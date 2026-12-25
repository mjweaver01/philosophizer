// AI SDK Models
export const DEFAULT_LOCAL_MODEL = 'qwen/qwen3-1.7b';
export const LLM_MODEL = process.env.LLM_MODEL || DEFAULT_LOCAL_MODEL;
/**
 * Model that writes the search questions while indexing texts. Must be a local
 * model. When unset, indexing uses LLM_MODEL if that is local.
 */
export const HQE_MODEL = process.env.HQE_MODEL || undefined;
export const WEB_SEARCH_MODEL = process.env.SEARCH_MODEL || 'gpt-4.1-mini';

/**
 * Approximate limit, in tokens, on the chat history sent with each message.
 * The oldest turns are left out first. Unset means no limit.
 */
export const CHAT_HISTORY_MAX_TOKENS =
  Number(process.env.CHAT_HISTORY_MAX_TOKENS) || undefined;

// Embedding Configuration
export const EMBEDDING_BASE_URL =
  process.env.EMBEDDING_BASE_URL || 'http://localhost:1234/v1';
export const EMBEDDING_API_KEY =
  process.env.EMBEDDING_API_KEY || process.env.OPENAI_API_KEY || 'lm-studio';
export const EMBEDDING_MODEL_NAME =
  process.env.EMBEDDING_MODEL ||
  'text-embedding-nomic-embed-text-v1.5-embedding';
