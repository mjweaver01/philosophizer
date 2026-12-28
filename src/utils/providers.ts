import type { LanguageModel } from 'ai';
import { openai, createOpenAI } from '@ai-sdk/openai';
import { anthropic, type AnthropicProviderOptions } from '@ai-sdk/anthropic';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import {
  EMBEDDING_BASE_URL,
  EMBEDDING_API_KEY,
  EMBEDDING_MODEL_NAME,
} from '../constants/providers';
import { getSystemPrompt } from '../constants/prompts';

// LMStudio/Ollama provider - configurable via environment variable
// Defaults to localhost:1234 for LMStudio, but can be set to http://ollama:11434/v1 for containerized Ollama
const lmstudio = createOpenAICompatible({
  name: 'lmstudio',
  baseURL: process.env.LMSTUDIO_BASE_URL || 'http://localhost:1234/v1',
});

export interface ModelProvider {
  id: string;
  name: string;
  available: boolean;
  model: LanguageModel;
  defaultSystemPrompt: string;
  /** Runs on this machine through LM Studio/Ollama */
  local?: boolean;
  costPerToken?: {
    prompt: number; // Cost per 1M tokens
    completion: number; // Cost per 1M tokens
  };
}

export interface ModelsResponse {
  defaultModel: string;
  models: ModelProvider[];
}

const checkApiKey = (key: string | undefined, provider: string): boolean => {
  const exists = !!key;
  if (!exists) {
    console.warn(
      `[API] ${provider}_API_KEY is not set in environment variables`
    );
  }
  return exists;
};

/**
 * Helper to create Anthropic models with adaptive thinking.
 *
 * Claude Opus 4.7 and later reject a fixed thinking budget (it is deprecated
 * on Sonnet 4.6), so the model decides how much to think. `display:
 * 'summarized'` asks for a readable summary of the reasoning, which the
 * frontend shows as thinking blocks (the API default is to omit it).
 *
 * @param modelId - The Anthropic model ID (e.g., 'claude-sonnet-5-6')
 * @param maxOutputTokens - Output limit per response, thinking included. Set it
 *   for models the installed @ai-sdk/anthropic doesn't recognize, which it
 *   would otherwise limit to 4096 tokens.
 * @returns A language model configured with adaptive thinking
 */
function createAnthropicModelWithThinking(
  modelId: string,
  maxOutputTokens?: number
): LanguageModel {
  const baseModel = anthropic(modelId);

  const withThinking = (options: any) => ({
    ...options,
    maxOutputTokens: options.maxOutputTokens ?? maxOutputTokens,
    providerOptions: {
      ...options.providerOptions,
      anthropic: {
        thinking: { type: 'adaptive' as const, display: 'summarized' as const },
        ...options.providerOptions?.anthropic,
      } satisfies AnthropicProviderOptions,
    },
  });

  // Wrap the model to inject thinking configuration into every call
  // Note: Use Object.create to preserve prototype getters like supportedUrls,
  // which are lost when using object spread on class instances.
  return Object.assign(
    Object.create(Object.getPrototypeOf(baseModel)),
    baseModel,
    {
      doGenerate: async (options: any) =>
        baseModel.doGenerate(withThinking(options)),
      doStream: async (options: any) =>
        baseModel.doStream(withThinking(options)),
    }
  ) as LanguageModel;
}

/** Output limit for Claude models newer than the installed Anthropic package */
const NEW_CLAUDE_MAX_OUTPUT_TOKENS = 32000;

/**
 * Chat models installed in LM Studio on the dev machine (`lms ls`).
 * The id must be the exact LM Studio model key.
 */
const LMSTUDIO_MODELS: { id: string; name: string }[] = [
  { id: 'qwen/qwen3-1.7b', name: 'Qwen3 1.7B' },
  { id: 'qwen/qwen3-4b', name: 'Qwen3 4B' },
  { id: 'qwen/qwen3-vl-4b', name: 'Qwen3 VL 4B' },
  { id: 'qwen3.5-2b', name: 'Qwen3.5 2B' },
  { id: 'qwen/qwen3.5-9b', name: 'Qwen3.5 9B' },
  { id: 'qwen3.6-14b-a3b-fablevibes', name: 'Qwen3.6 14B A3B Fablevibes' },
  { id: 'qwen/qwen3.6-35b-a3b', name: 'Qwen3.6 35B A3B' },
  {
    id: 'qwen3.6-35b-a3b-uncensored-hauhaucs-aggressive',
    name: 'Qwen3.6 35B A3B Uncensored Hauhaucs Aggressive',
  },
  { id: 'qwen/qwen4-35b-a3b', name: 'Qwen4 35B A3B' },
  {
    id: 'huihui-qwen4-35b-a3b-abliterated',
    name: 'Huihui Qwen4 35B A3B Abliterated',
  },
  {
    id: 'huihui-qwen3.8-27b-abliterated',
    name: 'Huihui Qwen3.8 27B Abliterated',
  },
  {
    id: 'huihui-qwythos-9b-claude-mythos-5-1m-abliterated',
    name: 'Huihui Qwythos 9B Abliterated',
  },
  {
    id: 'huihui-gpt-oss-20b-abliterated',
    name: 'Huihui GPT OSS 20B Abliterated',
  },
  { id: 'google/gemma-4-e2b', name: 'Gemma 4 E2B' },
  { id: 'google/gemma-4-12b-qat', name: 'Gemma 4 12B QAT' },
  { id: 'meta/muse-glimmer', name: 'Muse Glimmer' },
  { id: 'meta/muse-glimmer-1.5', name: 'Muse Glimmer 1.5' },
  { id: 'llama-3.2-1b-instruct', name: 'Llama 3.2 1B Instruct' },
];

// Lazy initialization to avoid module load time evaluation
let _modelProviders: ModelProvider[] | null = null;
let _initPromise: Promise<void> | null = null;

async function initializeModelProviders() {
  if (_modelProviders) return;

  const defaultSystemPrompt = getSystemPrompt();

  const openaiAvailable = checkApiKey(process.env.OPENAI_API_KEY, 'OPENAI');
  const anthropicAvailable = checkApiKey(
    process.env.ANTHROPIC_API_KEY,
    'ANTHROPIC'
  );

  _modelProviders = [
    {
      // OpenAI shuts this model down on Jan 14, 2027
      id: 'gpt-4.1-mini',
      name: 'GPT-4.1 Mini (OpenAI)',
      available: openaiAvailable,
      model: openai('gpt-4.1-mini'),
      defaultSystemPrompt,
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 0.4, completion: 1.6 },
    },
    {
      // OpenAI shuts this model down on Jan 14, 2027
      id: 'gpt-4.1',
      name: 'GPT-4.1 (OpenAI)',
      available: openaiAvailable,
      model: openai('gpt-4.1'),
      defaultSystemPrompt,
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 2, completion: 8 },
    },
    {
      id: 'gpt-5.5',
      name: 'GPT-5.5 (OpenAI)',
      available: openaiAvailable,
      model: openai('gpt-5.5'),
      defaultSystemPrompt,
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 5, completion: 30 },
    },
    {
      id: 'gpt-6-luna',
      name: 'GPT-6 Luna (OpenAI)',
      available: openaiAvailable,
      model: openai('gpt-6-luna'),
      defaultSystemPrompt,
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 0.1, completion: 0.5 },
    },
    {
      id: 'gpt-6.1-terra',
      name: 'GPT-6.1 Terra (OpenAI)',
      available: openaiAvailable,
      model: openai('gpt-6.1-terra'),
      defaultSystemPrompt,
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 1, completion: 5 },
    },
    {
      id: 'gpt-6.2-sol',
      name: 'GPT-6.2 Sol (OpenAI)',
      available: openaiAvailable,
      model: openai('gpt-6.2-sol'),
      defaultSystemPrompt,
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 2, completion: 10 },
    },
    {
      id: 'gpt-6.3-astra',
      name: 'GPT-6.3 Astra (OpenAI)',
      available: openaiAvailable,
      model: openai('gpt-6.3-astra'),
      defaultSystemPrompt,
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 8, completion: 40 },
    },
    {
      id: 'claude-4.6-sonnet',
      name: 'Claude Sonnet 4.6 (Anthropic)',
      available: anthropicAvailable,
      model: createAnthropicModelWithThinking('claude-sonnet-4-6'),
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 3, completion: 15 },
      defaultSystemPrompt,
    },
    {
      id: 'claude-4.7-opus',
      name: 'Claude Opus 4.7 (Anthropic)',
      available: anthropicAvailable,
      model: createAnthropicModelWithThinking('claude-opus-4-7'),
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 5, completion: 25 },
      defaultSystemPrompt,
    },
    {
      id: 'claude-5.5-haiku',
      name: 'Claude Haiku 5.5 (Anthropic)',
      available: anthropicAvailable,
      model: createAnthropicModelWithThinking(
        'claude-haiku-5-5',
        NEW_CLAUDE_MAX_OUTPUT_TOKENS
      ),
      // per 1M tokens (prompts up to 100K tokens) - verified Dec 2026
      costPerToken: { prompt: 0.1, completion: 0.5 },
      defaultSystemPrompt,
    },
    {
      id: 'claude-5.6-sonnet',
      name: 'Claude Sonnet 5.6 (Anthropic)',
      available: anthropicAvailable,
      model: createAnthropicModelWithThinking(
        'claude-sonnet-5-6',
        NEW_CLAUDE_MAX_OUTPUT_TOKENS
      ),
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 2, completion: 10 },
      defaultSystemPrompt,
    },
    {
      id: 'claude-5.6-opus',
      name: 'Claude Opus 5.6 (Anthropic)',
      available: anthropicAvailable,
      model: createAnthropicModelWithThinking(
        'claude-opus-5-6',
        NEW_CLAUDE_MAX_OUTPUT_TOKENS
      ),
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 4, completion: 20 },
      defaultSystemPrompt,
    },
    {
      id: 'claude-5.2-fable',
      name: 'Claude Fable 5.2 (Anthropic)',
      available: anthropicAvailable,
      model: createAnthropicModelWithThinking(
        'claude-fable-5-2',
        NEW_CLAUDE_MAX_OUTPUT_TOKENS
      ),
      // per 1M tokens - verified Dec 2026
      costPerToken: { prompt: 8, completion: 40 },
      defaultSystemPrompt,
    },
    ...(process.env.NODE_ENV === 'development'
      ? LMSTUDIO_MODELS.map(({ id, name }) => ({
          id,
          name: `${name} (LMStudio)`,
          available: true,
          model: lmstudio(id),
          defaultSystemPrompt,
          local: true,
          costPerToken: { prompt: 0, completion: 0 },
        }))
      : []),
  ];
}

export const modelProviders = async (): Promise<ModelProvider[]> => {
  if (!_initPromise) {
    _initPromise = initializeModelProviders();
  }
  await _initPromise;
  return _modelProviders!;
};

export async function getModelProviderById(
  id: string
): Promise<ModelProvider | undefined> {
  const providers = await modelProviders();
  return providers.find(provider => provider.id === id);
}

export async function getAvailableModelProviders(): Promise<ModelProvider[]> {
  const providers = await modelProviders();
  return providers.filter(provider => provider.available);
}

// Embedding provider (for RAG/vector store)
const embeddingProvider = createOpenAI({
  baseURL: EMBEDDING_BASE_URL,
  apiKey: EMBEDDING_API_KEY,
});

export const EMBEDDING_MODEL =
  embeddingProvider.embedding(EMBEDDING_MODEL_NAME);
