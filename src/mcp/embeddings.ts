import type { McpConfig } from './config';
import { UserFacingError, retryFor } from './retry';

/** nomic-embed-text gives 768 numbers, the size stored in the library */
export const VECTOR_SIZE = 768;

/** How long to keep trying while a sleeping embedding service wakes */
const WAKE_MS = 60_000;
const REQUEST_TIMEOUT_MS = 30_000;
const DOWNLOAD_TIMEOUT_MS = 10 * 60_000;

/**
 * Client for an OpenAI-compatible embedding server, such as Ollama.
 */
export class Embedder {
  private download: Promise<void> | null = null;

  constructor(private config: McpConfig) {}

  async embed(text: string): Promise<number[]> {
    return retryFor(WAKE_MS, async () => {
      const response = await this.request(text);

      if (response.status === 404) {
        await response.body?.cancel();
        await this.downloadModel();
        throw new Error('The embedding model was missing');
      }
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 200);
        throw new Error(`Embedding server said ${response.status}: ${detail}`);
      }

      const body = (await response.json()) as {
        data?: { embedding?: number[] }[];
      };
      const vector = body.data?.[0]?.embedding;
      if (
        !Array.isArray(vector) ||
        vector.length !== VECTOR_SIZE ||
        !vector.every(Number.isFinite)
      ) {
        throw new UserFacingError(
          `The embedding model "${this.config.embeddingModel}" gave ${vector?.length ?? 0} numbers, but the library needs ${VECTOR_SIZE}. Use nomic-embed-text v1.5.`
        );
      }
      return vector;
    });
  }

  private request(input: string): Promise<Response> {
    return fetch(`${this.config.embeddingBaseUrl}/embeddings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.config.embeddingApiKey}`,
      },
      body: JSON.stringify({ model: this.config.embeddingModel, input }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  }

  /**
   * Ask Ollama to download the model. This runs over the private network, so
   * the Ollama service never needs a public address.
   */
  private downloadModel(): Promise<void> {
    this.download ??= (async () => {
      const { embeddingBaseUrl, embeddingModel } = this.config;
      console.log(`Downloading ${embeddingModel} into Ollama...`);

      const response = await fetch(
        `${embeddingBaseUrl.replace(/\/v1$/, '')}/api/pull`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: embeddingModel, stream: false }),
          signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
        }
      );
      const detail = (await response.text()).slice(0, 200);
      if (!response.ok || !detail.includes('success')) {
        throw new UserFacingError(
          `The embedding server doesn't have "${embeddingModel}" and couldn't download it: ${detail}`
        );
      }
      console.log(`Downloaded ${embeddingModel}.`);
    })().finally(() => {
      this.download = null;
    });
    return this.download;
  }
}

/** Cosine similarity: 1 means the two vectors point the same way */
export function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let aa = 0;
  let bb = 0;
  for (let i = 0; i < a.length; i++) {
    const x = a[i]!;
    const y = b[i] ?? 0;
    dot += x * y;
    aa += x * x;
    bb += y * y;
  }
  return dot / Math.sqrt(aa * bb);
}
