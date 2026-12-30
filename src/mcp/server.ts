/**
 * Library MCP service.
 *
 * Lets Claude search the philosopher texts from anywhere. It needs only the
 * library database and an embedding model, with no chat model, and it runs
 * apart from the main app, whose own API has no login check.
 *
 * Setup: MCP.md
 */

import { readConfig, type McpConfig } from './config';
import { Embedder } from './embeddings';
import { Library } from './library';
import { handleMcp, type McpServer } from './protocol';
import { UserFacingError } from './retry';
import { TOOLS, callTool } from './tools';

const PREPARE_RETRY_MS = 15_000;
/** Claude gives up on a tool call after 240 seconds */
const PREPARE_WAIT_MS = 90_000;
const MAX_REQUEST_BYTES = 64 * 1024;

let config: McpConfig;
try {
  config = readConfig();
} catch (error) {
  console.error(`Can't start:\n${(error as Error).message}`);
  process.exit(1);
}

const library = new Library(config.databaseUrl, new Embedder(config));

let ready = false;
let problem = 'The library is still being set up. Try again in a few minutes.';

/** Keep trying, because the first load of the database takes a while */
async function prepare(): Promise<void> {
  while (!ready) {
    try {
      await library.prepare();
      ready = true;
    } catch (error) {
      console.error('Not ready yet:', (error as Error).message);
      if (error instanceof UserFacingError) problem = error.message;
      await Bun.sleep(PREPARE_RETRY_MS);
    }
  }
}
const prepared = prepare();

const mcp: McpServer = {
  name: 'philosophizer-library',
  title: 'Philosophizer library',
  version: '1.0.0',
  instructions:
    'Search the full text of a library of philosophy, theology and scripture. Quote only words that search_library returned, and give the author and title with each quote.',
  tools: TOOLS,
  async callTool(name, args) {
    await Promise.race([prepared, Bun.sleep(PREPARE_WAIT_MS)]);
    if (!ready) throw new UserFacingError(problem);

    const started = Date.now();
    const text = await callTool(library, name, args);
    console.log(`${name}: ${Date.now() - started} ms`);
    return text;
  },
};

const server = Bun.serve({
  port: config.port,
  hostname: '0.0.0.0',
  // Bun's longest. A search can wait for the database and the model to wake.
  idleTimeout: 255,
  maxRequestBodySize: MAX_REQUEST_BYTES,
  routes: {
    '/health': () => Response.json({ ok: true, ready }),
    '/mcp': request => handleMcp(request, mcp, config.apiKey),
  },
  fetch: () => new Response('Not found', { status: 404 }),
});

console.log(`Library MCP listening on port ${server.port} at /mcp`);

for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.on(signal, () => process.exit(0));
}
