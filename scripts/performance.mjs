import lighthouse from 'lighthouse';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const installedChrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const chrome = process.env.CHROME_PATH || (existsSync(installedChrome) ? installedChrome : 'google-chrome');
const origin = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';
await mkdir('artifacts', { recursive: true });
const metrics = [];
for (const device of ['mobile', 'desktop']) {
  const profile = await mkdtemp(join(tmpdir(), 'codeoren-lighthouse-'));
  const port = device === 'mobile' ? 9333 : 9334;
  const processHandle = spawn(chrome, ['--headless', '--no-first-run', '--no-default-browser-check',
    '--disable-extensions', '--disable-background-networking', '--no-sandbox',
    '--remote-debugging-port=' + port, '--user-data-dir=' + profile, 'about:blank'],
  { windowsHide: true, stdio: 'ignore' });
  try {
    let ready = false;
    for (let attempt = 0; attempt < 50; attempt++) {
      try { ready = (await fetch('http://127.0.0.1:' + port + '/json/version')).ok; } catch {}
      if (ready) break;
      await new Promise(resolve => setTimeout(resolve, 250));
    }
    if (!ready) throw new Error('Chrome could not open a debugging port.');
    const result = await lighthouse(origin, {
      port,
      output: ['html', 'json'],
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    }, { extends: 'lighthouse:default', settings: device === 'desktop' ? {
      formFactor: 'desktop',
      screenEmulation: { mobile: false, width: 1440, height: 900, deviceScaleFactor: 1, disabled: false },
      throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 },
    } : {} });
    if (!result || result.lhr.runtimeError) throw new Error(result?.lhr.runtimeError?.message || 'Lighthouse returned no report.');
    const [html, json] = result.report;
    await writeFile('artifacts/lighthouse-' + device + '.html', html);
    await writeFile('artifacts/lighthouse-' + device + '.json', json);
    const { categories, audits } = result.lhr;
    metrics.push({
      device,
      scores: Object.fromEntries(Object.entries(categories).map(([name, data]) => [name, Math.round(data.score * 100)])),
      fcp: audits['first-contentful-paint'].displayValue,
      lcp: audits['largest-contentful-paint'].displayValue,
      cls: audits['cumulative-layout-shift'].displayValue,
      tbt: audits['total-blocking-time'].displayValue,
      transfer: audits['total-byte-weight'].displayValue,
    });
  } finally {
    if (process.platform === 'win32' && processHandle.pid) {
      try { execFileSync('taskkill', ['/pid', String(processHandle.pid), '/t', '/f'], { windowsHide: true, stdio: 'ignore' }); } catch {}
    } else processHandle.kill();
    await rm(profile, { recursive: true, force: true, maxRetries: 4, retryDelay: 180 }).catch(() => {});
  }
}
await writeFile('artifacts/performance.json', JSON.stringify(metrics, null, 2));
console.table(metrics.map(({ scores, ...rest }) => ({ ...rest, ...scores })));
