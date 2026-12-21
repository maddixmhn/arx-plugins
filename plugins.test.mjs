import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import test from 'node:test';

const { plugins } = JSON.parse(readFileSync(new URL('plugins.json', import.meta.url), 'utf8'));

function start(command, args) {
  const child = spawn(command, args, { stdio: ['pipe', 'pipe', 'inherit'], shell: process.platform === 'win32' });
  const waiting = new Map();
  createInterface({ input: child.stdout }).on('line', line => {
    const message = JSON.parse(line);
    waiting.get(message.id)?.(message);
  });
  const send = message => child.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...message }) + '\n');
  let id = 0;
  return {
    child,
    notify: method => send({ method }),
    request: (method, params) => new Promise((resolve, reject) => {
      waiting.set(++id, resolve);
      child.once('exit', code => reject(new Error(`exited with ${code}`)));
      send({ id, method, params });
    }),
  };
}

async function listTools(command, args) {
  const server = start(command, args);
  try {
    await server.request('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } });
    server.notify('notifications/initialized');
    return (await server.request('tools/list', {})).result.tools;
  } finally {
    server.child.stdin.end();
    server.child.kill();
  }
}

test('names are unique', () => assert.equal(new Set(plugins.map(p => p.name)).size, plugins.length));

test('the ARX server in this folder lists its tools', async () => {
  const tools = await listTools('node', ['plugins/arx-os/server.mjs']);
  assert.ok(tools.some(tool => tool.name === 'arx_open'));
});

for (const { name, transport } of plugins) {
  test(`${name} installs and lists tools`, { skip: !process.env.INSTALL, timeout: 180_000 }, async () => {
    assert.ok((await listTools(transport.command, transport.args)).length > 0);
  });
}
