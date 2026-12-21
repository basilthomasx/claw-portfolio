import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

process.env.NODE_ENV = 'test';
process.env.AI_SERVICE_URL = 'http://127.0.0.1:59999';

const { default: app } = await import('../src/app.js');

let server;
let baseUrl;

describe('AI Evaluator Proxy Module (/api/v1/ai)', () => {
  before(async () => {
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('GET /api/v1/ai/health returns 503 when AI service is unreachable', async () => {
    const res = await fetch(`${baseUrl}/api/v1/ai/health`);
    const body = await res.json();

    assert.equal(res.status, 503);
    assert.equal(body.success, false);
    assert.equal(body.data.aiService, 'unreachable');
  });

  it('POST /api/v1/ai/evaluate rejects missing or too-short jobDescription with 400', async () => {
    const res = await fetch(`${baseUrl}/api/v1/ai/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetRole: 'Full-Stack Developer', jobDescription: '' }),
    });
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.message, 'Validation failed');
  });
});
