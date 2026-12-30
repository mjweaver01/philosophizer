/**
 * Settings for the library MCP service, read once at startup.
 */

const MIN_KEY_LENGTH = 32;

export interface McpConfig {
  apiKey: string;
  databaseUrl: string;
  embeddingBaseUrl: string;
  embeddingApiKey: string;
  embeddingModel: string;
  port: number;
}

/**
 * Read the settings, or throw with a message that says what to fix. The
 * service must never start open to the internet, so a missing key is an error.
 */
export function readConfig(
  env: Record<string, string | undefined> = process.env
): McpConfig {
  const problems: string[] = [];

  const apiKey = env.MCP_API_KEY?.trim() ?? '';
  if (!apiKey) {
    problems.push(
      'MCP_API_KEY is not set. Make one with: openssl rand -hex 32'
    );
  } else if (apiKey.length < MIN_KEY_LENGTH) {
    problems.push(
      `MCP_API_KEY is too short. Use at least ${MIN_KEY_LENGTH} characters, for example from: openssl rand -hex 32`
    );
  } else if (/\s/.test(apiKey) || /your|change|placeholder/i.test(apiKey)) {
    problems.push('MCP_API_KEY still looks like a placeholder.');
  }

  const databaseUrl = env.DATABASE_URL?.trim() ?? '';
  if (!databaseUrl) problems.push('DATABASE_URL is not set.');

  const embeddingBaseUrl = env.EMBEDDING_BASE_URL?.trim() ?? '';
  if (!embeddingBaseUrl) problems.push('EMBEDDING_BASE_URL is not set.');

  const port = Number(env.PORT || 1739);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    problems.push('PORT is not a valid port number.');
  }

  if (problems.length > 0) {
    throw new Error(problems.join('\n'));
  }

  return {
    apiKey,
    databaseUrl,
    embeddingBaseUrl: embeddingBaseUrl.replace(/\/+$/, ''),
    embeddingApiKey: env.EMBEDDING_API_KEY?.trim() || 'ollama',
    embeddingModel: env.EMBEDDING_MODEL?.trim() || 'nomic-embed-text:v1.5',
    port,
  };
}
