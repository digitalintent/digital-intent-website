import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';
import {
  type Env,
  MAX_PATH_LENGTH,
  errorLogLine,
  reasonFor,
} from './error-log.ts';
import worker from './index.ts';

const ORIGIN = 'https://example.test';

/** A stand-in for the assets binding that answers every request with `status`. */
function assetsAnswering(status: number): Env {
  return {
    ASSETS: {
      // 204 and 304 responses cannot have a body.
      fetch: async () =>
        new Response([204, 304].includes(status) ? null : 'body', { status }),
    },
  };
}

let logged: string[];

beforeEach(() => {
  logged = [];
  mock.method(console, 'log', (line: string) => logged.push(line));
});

afterEach(() => mock.restoreAll());

describe('worker fetch', () => {
  it('passes successful responses through without logging', async () => {
    const env = assetsAnswering(200);
    const response = await worker.fetch(new Request(`${ORIGIN}/about/`), env);
    assert.equal(response.status, 200);
    assert.deepEqual(logged, []);
  });

  it('does not log redirects or not-modified responses', async () => {
    for (const status of [301, 307, 304]) {
      const env = assetsAnswering(status);
      await worker.fetch(new Request(`${ORIGIN}/about`), env);
    }
    assert.deepEqual(logged, []);
  });

  it('returns the assets response unchanged when it is an error', async () => {
    const original = new Response('not found page', { status: 404 });
    const env: Env = { ASSETS: { fetch: async () => original } };
    const response = await worker.fetch(new Request(`${ORIGIN}/nope/`), env);
    assert.equal(response, original);
  });

  it('logs one JSON line with only the allowed fields for a 404', async () => {
    await worker.fetch(
      new Request(`${ORIGIN}/missing-page/`),
      assetsAnswering(404),
    );
    assert.equal(logged.length, 1);
    const line = JSON.parse(logged[0]);
    assert.deepEqual(Object.keys(line).sort(), [
      'event',
      'method',
      'path',
      'reason',
      'status',
      'ts',
    ]);
    assert.equal(line.event, 'http_error');
    assert.equal(line.method, 'GET');
    assert.equal(line.path, '/missing-page/');
    assert.equal(line.status, 404);
    assert.equal(line.reason, 'not_found');
    assert.match(line.ts, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
  });

  for (const [method, status, reason] of [
    ['POST', 405, 'method_not_allowed'],
    ['GET', 400, 'bad_request'],
    ['GET', 403, 'client_error'],
    ['GET', 500, 'server_error'],
    ['GET', 503, 'server_error'],
  ] as const) {
    it(`logs ${status} for ${method} as ${reason}`, async () => {
      await worker.fetch(
        new Request(`${ORIGIN}/x/`, { method }),
        assetsAnswering(status),
      );
      const line = JSON.parse(logged[0]);
      assert.equal(line.status, status);
      assert.equal(line.method, method);
      assert.equal(line.reason, reason);
    });
  }

  it('never logs the query string, headers or body', async () => {
    const request = new Request(
      `${ORIGIN}/contact/?email=someone%40example.com&token=abc123`,
      {
        method: 'POST',
        headers: {
          cookie: 'session=secret-cookie',
          authorization: 'Bearer secret-token',
          'user-agent': 'Mozilla/5.0 (Unique Browser Build 1234)',
          'cf-connecting-ip': '203.0.113.7',
          'x-forwarded-for': '203.0.113.7',
          referer: 'https://elsewhere.test/page?id=42',
        },
        body: 'name=Someone&message=private',
      },
    );
    await worker.fetch(request, assetsAnswering(405));
    assert.equal(logged.length, 1);
    const text = logged[0];
    for (const secret of [
      'someone',
      'example.com',
      'abc123',
      'secret-cookie',
      'secret-token',
      'Mozilla',
      '203.0.113.7',
      'elsewhere',
      'private',
      '?',
    ]) {
      assert.ok(!text.includes(secret), `log line contains "${secret}"`);
    }
    assert.equal(JSON.parse(text).path, '/contact/');
  });

  it('logs and rethrows when the assets binding fails', async () => {
    const failure = new Error('binding unavailable');
    const env: Env = {
      ASSETS: {
        fetch: async () => {
          throw failure;
        },
      },
    };
    await assert.rejects(
      worker.fetch(new Request(`${ORIGIN}/about/`), env),
      failure,
    );
    const line = JSON.parse(logged[0]);
    assert.equal(line.status, 500);
    assert.equal(line.reason, 'asset_fetch_failed');
    assert.equal(line.path, '/about/');
  });
});

describe('reasonFor', () => {
  it('marks missing build files as stale_build_asset', () => {
    assert.equal(
      reasonFor(404, '/_astro/BaseLayout.Ab12Cd.css'),
      'stale_build_asset',
    );
  });

  for (const path of [
    '/wp-login.php',
    '/wp-admin/',
    '/wordpress/wp-admin/setup-config.php',
    '/xmlrpc.php',
    '/.env',
    '/app/.env',
    '/.git/config',
    '/phpmyadmin/',
    '/cgi-bin/luci',
    '/vendor/phpunit/phpunit/src/Util/PHP/eval-stdin.php',
    '/backup.sql',
    '/config.yml',
    '/actuator/health',
    '/index.aspx',
  ]) {
    it(`marks ${path} as scanner_probe`, () => {
      assert.equal(reasonFor(404, path), 'scanner_probe');
    });
  }

  for (const path of [
    '/teachers/lesson-two/',
    '/abuot/',
    '/resources/password-cyber-sleuths/v2.0/password-cyber-sleuths-v2.0.pdf',
    '/team/someone.webp',
    '/environment/',
    '/wpa/',
  ]) {
    it(`keeps ${path} as not_found`, () => {
      assert.equal(reasonFor(404, path), 'not_found');
    });
  }

  it('only treats 404s as probes', () => {
    assert.equal(reasonFor(405, '/wp-login.php'), 'method_not_allowed');
  });
});

describe('errorLogLine', () => {
  const now = new Date('2026-12-01T12:00:00.000Z');

  it('caps long paths', () => {
    const long = `/${'a'.repeat(500)}`;
    const line = errorLogLine(
      new Request(`${ORIGIN}${long}`),
      404,
      undefined,
      now,
    );
    assert.equal(line.path.length, MAX_PATH_LENGTH);
    assert.ok(line.path.endsWith('…'));
  });

  it('keeps the path percent-encoded', () => {
    const line = errorLogLine(
      new Request(`${ORIGIN}/a b/<script>`),
      404,
      undefined,
      now,
    );
    assert.equal(line.path, '/a%20b/%3Cscript%3E');
  });

  it('replaces a method that is not plain letters', () => {
    const request = { method: 'GET\n{"x":1}', url: `${ORIGIN}/` } as Request;
    assert.equal(errorLogLine(request, 400, undefined, now).method, 'OTHER');
  });

  it('copes with a URL that cannot be parsed', () => {
    const request = { method: 'GET', url: 'not a url' } as Request;
    const line = errorLogLine(request, 400, undefined, now);
    assert.equal(line.path, '(unparseable)');
    assert.equal(line.ts, '2026-12-01T12:00:00.000Z');
  });
});
