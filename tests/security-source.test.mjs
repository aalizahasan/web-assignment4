import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
test('security headers include CSP, anti-framing and MIME protections', () => {
  const c = read('next.config.mjs');
  for (const h of ['Content-Security-Policy', 'X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'Strict-Transport-Security']) {
    assert.ok(c.includes(h), 'missing ' + h);
  }
  assert.match(c, /frame-ancestors 'none'/);
  assert.match(c, /poweredByHeader: false/);
});
test('comment route uses strict input schema and returns HTTP 400', () => {
  const c = read('app/api/comments/route.js');
  assert.match(c, /z\.strictObject/);
  assert.match(c, /safeParse/);
  assert.match(c, /status: 400/);
});
test('admin API performs its own 401 and 403 checks', () => {
  const c = read('app/api/admin/users/route.js');
  assert.match(c, /await getSession\(\)/);
  assert.match(c, /status: 401/);
  assert.match(c, /session\.role !== 'admin'/);
  assert.match(c, /status: 403/);
});
test('session has expiry and HMAC verification', () => {
  const c = read('lib/session.js');
  assert.match(c, /createHmac\('sha256'/);
  assert.match(c, /timingSafeEqual/);
  assert.match(c, /data\.exp <= Date\.now\(\)\/1000/);
});
test('XSS example is text, not dangerous HTML rendering', () => {
  const c = read('app/page.jsx');
  assert.match(c, /<pre data-testid="xss-safe">{payload}<\/pre>/);
  assert.ok(!c.includes('dangerouslySetInnerHTML'));
});