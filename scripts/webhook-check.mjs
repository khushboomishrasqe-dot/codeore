import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, rmdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:https';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getCACertificates, setDefaultCACertificates } from 'node:tls';

const gitOpenSsl = 'C:/Program Files/Git/usr/bin/openssl.exe';
const openssl = process.env.OPENSSL_PATH || (existsSync(gitOpenSsl) ? gitOpenSsl : 'openssl');
const directory = await mkdtemp(join(tmpdir(), 'codeoren-delivery-check-'));
const cert = join(directory, 'local.crt');
const key = join(directory, 'local.key');
const testOrigin = 'https://fixture.codeoren.invalid';
const delivered = [];
let webhook;

try {
  execFileSync(openssl, ['req', '-x509', '-newkey', 'rsa:2048', '-sha256', '-days', '1', '-nodes',
    '-subj', '/CN=127.0.0.1', '-addext', 'subjectAltName=IP:127.0.0.1', '-keyout', key, '-out', cert],
  { windowsHide: true, stdio: 'ignore' });

  const certificate = await readFile(cert, 'utf8');
  setDefaultCACertificates([...getCACertificates(), certificate]);
  webhook = createServer({ cert: certificate, key: await readFile(key) }, async (request, response) => {
    let body = '';
    for await (const chunk of request) body += chunk;
    delivered.push({ authorization: request.headers.authorization, data: JSON.parse(body) });
    response.writeHead(202).end();
  });
  webhook.listen(0, '127.0.0.1');
  await once(webhook, 'listening');
  const address = webhook.address();
  assert(address && typeof address !== 'string');

  process.env.LEAD_WEBHOOK_URL = 'https://127.0.0.1:' + address.port;
  process.env.LEAD_WEBHOOK_TOKEN = 'local-test-token';
  delete process.env.TRUSTED_CLIENT_IP_HEADER;

  // Load the same TypeScript handler used by Next.js so this check needs one
  // local TLS listener and can keep its certificate trust private to this process.
  const require = createRequire(import.meta.url);
  const ts = require('typescript');
  const readSource = require('node:fs').readFileSync;
  require.extensions['.ts'] = (module, filename) => {
    const { outputText } = ts.transpileModule(readSource(filename, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    });
    module._compile(outputText, filename);
  };
  const { POST } = require('../app/api/enquiry/route.ts');

  const data = { type: 'contact', name: 'Test Person', email: 'tester@example.com', consent: true, message: 'Local fixture for the lead workflow.' };
  const submit = (payload) => POST(new Request(testOrigin + '/api/enquiry', { method: 'POST',
    headers: { 'content-type': 'application/json', origin: testOrigin, host: 'fixture.codeoren.invalid' }, body: JSON.stringify(payload) }));
  assert.equal((await submit({ ...data, companyWebsite: 'honeypot' })).status, 422);
  for (let i = 0; i < 5; i++) {
    const response = await submit(data);
    assert.equal(response.status, 200, await response.text());
  }
  assert.equal((await submit(data)).status, 429);
  assert.equal(delivered.length, 5);
  for (const lead of delivered) {
    assert.equal(lead.authorization, 'Bearer local-test-token');
    assert.deepEqual(lead.data, data);
  }
  await mkdir('artifacts', { recursive: true });
  const evidence = { result: 'pass', destination: 'local TLS fixture', accepted: delivered.length, honeypotStatus: 422, rateLimitStatus: 429 };
  await writeFile('artifacts/webhook-check.json', JSON.stringify(evidence, null, 2));
  console.log(evidence);
} finally {
  webhook?.closeAllConnections();
  webhook?.close();
  await rm(cert, { force: true });
  await rm(key, { force: true });
  await rmdir(directory).catch(() => {});
}

