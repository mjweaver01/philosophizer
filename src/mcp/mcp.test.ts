import { describe, expect, test } from 'bun:test';
import { readConfig } from './config';
import { overlapLength, textAfter, textBefore } from './library';
import { handleMcp, type McpServer } from './protocol';
import { UserFacingError } from './retry';

const KEY = 'k'.repeat(40);

const server: McpServer = {
  name: 'test',
  title: 'Test',
  version: '1',
  instructions: '',
  tools: [{ name: 'echo' }],
  async callTool(name, args) {
    if (name === 'explain') throw new UserFacingError('Try another way');
    if (name === 'crash') throw new Error('password=hunter2');
    return String(args.text);
  },
};

function send(body: unknown, headers: Record<string, string> = {}, path = '') {
  return handleMcp(
    new Request(`http://localhost/mcp${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${KEY}`, ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
    server,
    KEY
  );
}

const request = (method: string, params?: object) => ({
  jsonrpc: '2.0',
  id: 1,
  method,
  params,
});

describe('config', () => {
  const good = {
    MCP_API_KEY: KEY,
    DATABASE_URL: 'postgresql://localhost/db',
    EMBEDDING_BASE_URL: 'http://localhost/v1/',
  };

  test('reads good settings', () => {
    expect(readConfig(good).embeddingBaseUrl).toBe('http://localhost/v1');
  });

  test.each([undefined, '', '   ', 'short', 'your-key-here-'.repeat(4)])(
    'refuses the key %p',
    key => {
      expect(() => readConfig({ ...good, MCP_API_KEY: key })).toThrow(
        'MCP_API_KEY'
      );
    }
  );
});

describe('key check', () => {
  const list = request('tools/list');

  test('accepts a Bearer key or an X-API-Key header', async () => {
    expect((await send(list)).status).toBe(200);
    expect(
      (await send(list, { Authorization: '', 'X-API-Key': KEY })).status
    ).toBe(200);
  });

  test('refuses a wrong key, no key, or a key in the address', async () => {
    expect((await send(list, { Authorization: 'Bearer nope' })).status).toBe(
      401
    );
    expect((await send(list, { Authorization: '' })).status).toBe(401);
    expect(
      (await send(list, { Authorization: '' }, `?api_key=${KEY}`)).status
    ).toBe(401);
  });
});

describe('protocol', () => {
  test('agrees on a version it knows, or offers its newest', async () => {
    const version = async (protocolVersion: string) => {
      const reply = await send(request('initialize', { protocolVersion }));
      return ((await reply.json()) as any).result.protocolVersion;
    };
    expect(await version('2025-06-18')).toBe('2025-06-18');
    expect(await version('1999-01-01')).toBe('2025-11-25');
  });

  test('takes a notification without answering', async () => {
    const reply = await send({
      jsonrpc: '2.0',
      method: 'notifications/initialized',
    });
    expect(reply.status).toBe(202);
    expect(await reply.text()).toBe('');
  });

  test('runs a tool', async () => {
    const reply = await send(
      request('tools/call', { name: 'echo', arguments: { text: 'hi' } })
    );
    expect(((await reply.json()) as any).result.content[0].text).toBe('hi');
  });

  test('explains expected problems and hides internal ones', async () => {
    const text = async (name: string) => {
      const reply = await send(request('tools/call', { name }));
      const { result } = (await reply.json()) as any;
      expect(result.isError).toBe(true);
      return result.content[0].text;
    };
    expect(await text('explain')).toBe('Try another way');
    expect(await text('crash')).not.toContain('hunter2');
  });

  test('refuses bad JSON and unknown methods', async () => {
    expect((await send('{bad')).status).toBe(400);
    const reply = await send(request('nope'));
    expect(((await reply.json()) as any).error.code).toBe(-32601);
  });
});

describe('surrounding text', () => {
  const shared = 'A paragraph both passages hold.';

  test('leaves out what the passage already shows', () => {
    expect(textAfter(`One. ${shared}`, `${shared} Two.`)).toBe('Two.');
    expect(textBefore(`One. ${shared}`, `${shared} Two.`)).toBe('One.');
  });

  test('ignores a chance shared word', () => {
    expect(overlapLength('and so to God', 'God is love')).toBe(0);
  });

  test('marks where long text was cut', () => {
    const long = 'word '.repeat(1000);
    expect(textAfter('x', long).endsWith('word [...]')).toBe(true);
    expect(textBefore(long, 'x').startsWith('[...] word')).toBe(true);
  });
});
