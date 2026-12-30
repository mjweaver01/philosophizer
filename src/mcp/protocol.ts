/**
 * The part of the Model Context Protocol this service needs: JSON-RPC messages
 * over a single HTTP endpoint, with no sessions to keep.
 */

import { createHash, timingSafeEqual } from 'node:crypto';
import { UserFacingError } from './retry';

const PROTOCOL_VERSIONS = [
  '2025-11-25',
  '2025-06-18',
  '2025-03-26',
  '2024-11-05',
];

const PARSE_ERROR = -32700;
const INVALID_REQUEST = -32600;
const METHOD_NOT_FOUND = -32601;
const INVALID_PARAMS = -32602;

export interface McpServer {
  name: string;
  title: string;
  version: string;
  instructions: string;
  tools: object[];
  callTool(name: string, args: Record<string, unknown>): Promise<string>;
}

type Id = string | number | null;

/**
 * Check the key in the Authorization or X-API-Key header. The web address is
 * never checked, because addresses end up in logs.
 */
export function isAuthorized(headers: Headers, apiKey: string): boolean {
  const bearer = headers.get('Authorization')?.match(/^Bearer\s+(\S+)$/i)?.[1];
  const given = bearer ?? headers.get('X-API-Key') ?? '';
  // Hashing first gives equal lengths, so the comparison takes the same time
  // whatever was sent
  const hash = (text: string) => createHash('sha256').update(text).digest();
  return timingSafeEqual(hash(given), hash(apiKey));
}

export async function handleMcp(
  request: Request,
  server: McpServer,
  apiKey: string
): Promise<Response> {
  if (!isAuthorized(request.headers, apiKey)) {
    return Response.json(
      { error: 'Missing or wrong key' },
      { status: 401, headers: { 'WWW-Authenticate': 'Bearer' } }
    );
  }
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(failure(null, PARSE_ERROR, 'Not valid JSON'), {
      status: 400,
    });
  }

  // Older protocol versions allow several messages in one request
  const messages = Array.isArray(body) ? body : [body];
  const replies = (
    await Promise.all(messages.map(message => answer(message, server)))
  ).filter(reply => reply !== null);

  if (messages.length > 0 && replies.length === 0) {
    return new Response(null, { status: 202 });
  }
  return Response.json(Array.isArray(body) ? replies : replies[0]);
}

async function answer(message: unknown, server: McpServer) {
  if (typeof message !== 'object' || message === null) {
    return failure(null, INVALID_REQUEST, 'Not a JSON-RPC message');
  }
  const { id, method, params } = message as {
    id?: Id;
    method?: unknown;
    params?: Record<string, unknown>;
  };

  // A message with no id is a notification, which gets no answer
  if (id === undefined) return null;
  if (typeof method !== 'string') {
    return failure(id, INVALID_REQUEST, 'No method given');
  }

  switch (method) {
    case 'initialize': {
      const wanted = String(params?.protocolVersion);
      return success(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(wanted)
          ? wanted
          : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: {
          name: server.name,
          title: server.title,
          version: server.version,
        },
        instructions: server.instructions,
      });
    }
    case 'ping':
      return success(id, {});
    case 'tools/list':
      return success(id, { tools: server.tools });
    case 'tools/call': {
      const name = params?.name;
      const args = params?.arguments ?? {};
      if (typeof name !== 'string' || typeof args !== 'object') {
        return failure(id, INVALID_PARAMS, 'Give a tool name and arguments');
      }
      return success(
        id,
        await runTool(server, name, args as Record<string, unknown>)
      );
    }
    default:
      return failure(id, METHOD_NOT_FOUND, `Unknown method: ${method}`);
  }
}

/** Tool problems go back as text, so Claude can read them and try again */
async function runTool(
  server: McpServer,
  name: string,
  args: Record<string, unknown>
) {
  try {
    const text = await server.callTool(name, args);
    return { content: [{ type: 'text', text }] };
  } catch (error) {
    if (!(error instanceof UserFacingError)) {
      console.error(`${name} failed:`, error);
    }
    const text =
      error instanceof UserFacingError
        ? error.message
        : 'The library could not be reached. It may still be waking up, so try once more in a minute.';
    return { content: [{ type: 'text', text }], isError: true };
  }
}

function success(id: Id, result: object) {
  return { jsonrpc: '2.0', id, result };
}

function failure(id: Id, code: number, message: string) {
  return { jsonrpc: '2.0', id, error: { code, message } };
}
