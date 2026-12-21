import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

process.env.NODE_ENV = 'test';

const { default: app } = await import('../src/app.js');

let server;
let baseUrl;

describe('Phase 2.1 Backend Foundation', () => {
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

  it('GET /api/v1/health returns server & database status without sensitive details', async () => {
    const res = await fetch(`${baseUrl}/api/v1/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.server, 'up');
    assert.ok(['connected', 'disconnected'].includes(body.data.database));
    assert.equal(body.data.environment, 'test');
    assert.ok(Date.parse(body.data.timestamp));
    assert.equal(body.stack, undefined);
  });

  it('GET /api/v1/health/db returns database reachability status', async () => {
    const res = await fetch(`${baseUrl}/api/v1/health/db`);
    const body = await res.json();

    assert.ok([200, 503].includes(res.status));
    assert.ok(['connected', 'disconnected'].includes(body.data.database));
    assert.equal(body.data.environment, 'test');
    assert.ok(Date.parse(body.data.timestamp));
  });

  it('Unknown route returns 404 JSON via notFound and errorHandler', async () => {
    const res = await fetch(`${baseUrl}/api/v1/nonexistent-endpoint`);
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.success, false);
    assert.match(body.message, /Route not found/i);
    assert.equal(body.stack, undefined);
  });

  it('Malformed JSON payload returns 400 JSON from centralized errorHandler', async () => {
    const res = await fetch(`${baseUrl}/api/v1/health`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"broken": ',
    });
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.match(body.message, /Malformed JSON/i);
  });

  it('Helmet security headers are present on responses', async () => {
    const res = await fetch(`${baseUrl}/api/v1/health`);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(res.headers.get('x-frame-options'));
  });
});
