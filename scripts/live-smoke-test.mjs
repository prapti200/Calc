import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

const LIVE_ORIGIN = (process.env.LIVE_ORIGIN || 'https://numzyra.com').replace(/\/+$/, '');
const WWW_ORIGIN = (process.env.WWW_ORIGIN || 'https://www.numzyra.com').replace(/\/+$/, '');
const STRICT_WWW_REDIRECT = process.env.STRICT_WWW_REDIRECT === 'true';

const EXPECTED_REDIRECTS = [
  ['/finance', '/financial'],
  ['/health-fitness', '/fitness'],
  ['/math-solvers', '/math'],
  ['/daily-utilities', '/other'],
  ['/about-us', '/about'],
  ['/terms-of-service', '/terms'],
  ['/math/scientific-calculator', '/scientific'],
  ['/financial/heloc', '/financial/heloc-calculator'],
  ['/financial/inflation', '/financial/inflation-calculator'],
  ['/body-fat', '/fitness/body-fat-calculator'],
];

const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const browserBin = chromeCandidates.find((p) => fs.existsSync(p));

let passed = 0;
let failed = 0;
const warnings = [];
const failures = [];

function recordPass(name, detail) {
  passed++;
  console.log(`PASS [${name}]${detail ? `: ${typeof detail === 'string' ? detail : JSON.stringify(detail)}` : ''}`);
}

function recordFail(name, err) {
  failed++;
  const msg = String(err?.message || err);
  failures.push({ name, error: msg });
  console.error(`FAIL [${name}]: ${msg}`);
}

function recordWarn(name, msg) {
  warnings.push({ name, message: msg });
  console.warn(`WARN [${name}]: ${msg}`);
}

function isThirdPartyNoise(url) {
  return /googlesyndication|doubleclick|googletagmanager|google-analytics|fundingchoicesmessages|google\.com\/pagead|adtrafficquality/i.test(url);
}

async function fetchReadOnly(url, opts = {}) {
  return fetch(url, {
    method: 'GET',
    redirect: 'manual',
    headers: { 'User-Agent': 'Numzyra-Live-SmokeTest/1.0 (read-only)' },
    ...opts,
  });
}

function parseRobotsGroups(text) {
  const groups = [];
  let current = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) continue;
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const val = line.slice(colon + 1).trim();
    if (key === 'user-agent') {
      if (!current || current.rules.length > 0) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(val.toLowerCase());
    } else if (current && (key === 'allow' || key === 'disallow')) {
      current.rules.push({ key, val });
    }
  }
  return groups;
}

async function runHttpChecks() {
  // 1. robots.txt (parse per User-agent group so Cloudflare-managed AI-bot blocks don't false-positive)
  try {
    const res = await fetchReadOnly(`${LIVE_ORIGIN}/robots.txt`);
    const body = await res.text();
    if (res.status !== 200) throw new Error(`HTTP ${res.status}`);
    const groups = parseRobotsGroups(body);
    const wildcardGroups = groups.filter((g) => g.agents.includes('*'));
    if (wildcardGroups.length === 0) throw new Error('robots.txt missing User-agent: * group');
    for (const g of wildcardGroups) {
      if (g.rules.some((r) => r.key === 'disallow' && r.val === '/')) {
        throw new Error('robots.txt blocks User-agent: * with Disallow: /');
      }
    }
    const wildcardAllowsRoot = wildcardGroups.some((g) => g.rules.some((r) => r.key === 'allow' && r.val === '/'));
    if (!wildcardAllowsRoot) throw new Error('robots.txt missing Allow: / for User-agent: *');
    for (const bot of ['mediapartners-google', 'google-display-ads-bot']) {
      const botGroups = groups.filter((g) => g.agents.includes(bot));
      if (botGroups.some((g) => g.rules.some((r) => r.key === 'disallow' && r.val === '/'))) {
        throw new Error(`robots.txt blocks ${bot} with Disallow: /`);
      }
    }
    if (!/Sitemap:\s*https:\/\/numzyra\.com\/sitemap\.xml/i.test(body)) {
      throw new Error('robots.txt missing canonical Sitemap directive');
    }
    const hasCfManaged = /# BEGIN Cloudflare Managed content/i.test(body);
    recordPass(
      'live:robots.txt',
      `HTTP 200, User-agent: * allowed, AdSense bots allowed, canonical sitemap present${hasCfManaged ? ' (Cloudflare Managed AI-bot section detected)' : ''}`
    );
  } catch (err) {
    recordFail('live:robots.txt', err);
  }

  // 2. sitemap.xml
  let baselineUrls = [];
  const baselinePath = path.resolve('config/canonical-baseline.json');
  if (fs.existsSync(baselinePath)) {
    baselineUrls = JSON.parse(fs.readFileSync(baselinePath, 'utf8')).sitemapUrls || [];
  }
  try {
    const res = await fetchReadOnly(`${LIVE_ORIGIN}/sitemap.xml`);
    const xml = await res.text();
    if (res.status !== 200) throw new Error(`HTTP ${res.status}`);
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const locSet = new Set(locs);
    if (locs.length === 0) throw new Error('sitemap.xml has 0 URLs');
    if (locSet.has(`${LIVE_ORIGIN}/math/scientific-calculator`)) {
      throw new Error('Deprecated duplicate /math/scientific-calculator present in live sitemap.xml');
    }
    if (!locSet.has(`${LIVE_ORIGIN}/financial/loan-calculator`)) {
      throw new Error('Restored /financial/loan-calculator missing from live sitemap.xml');
    }
    const missing = baselineUrls.filter((u) => !locSet.has(u));
    if (missing.length > 0) {
      throw new Error(`Live sitemap missing ${missing.length} baseline URL(s): ${missing.slice(0, 5).join(', ')}`);
    }
    recordPass('live:sitemap.xml', `${locs.length} URLs (baseline matched)`);
  } catch (err) {
    recordFail('live:sitemap.xml', err);
  }

  // 3. Key legacy 301 redirects
  for (const [from, expectedTo] of EXPECTED_REDIRECTS) {
    try {
      const res = await fetchReadOnly(`${LIVE_ORIGIN}${from}`);
      const loc = res.headers.get('location') || '';
      const okLoc = loc === expectedTo || loc === `${LIVE_ORIGIN}${expectedTo}`;
      if (res.status !== 301 || !okLoc) {
        throw new Error(`Expected 301 -> ${expectedTo}, got HTTP ${res.status} -> ${loc || '(none)'}`);
      }
      recordPass(`live:redirect:${from}`, `301 -> ${loc}`);
    } catch (err) {
      recordFail(`live:redirect:${from}`, err);
    }
  }

  // 4. Restored loan calculator page
  try {
    const res = await fetchReadOnly(`${LIVE_ORIGIN}/financial/loan-calculator`);
    const html = await res.text();
    if (res.status !== 200) throw new Error(`HTTP ${res.status}`);
    if (/content="[^"]*noindex/i.test(html)) throw new Error('Contains noindex directive');
    const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1];
    if (canon !== `${LIVE_ORIGIN}/financial/loan-calculator`) {
      throw new Error(`Unexpected canonical: ${canon}`);
    }
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) throw new Error(`Expected 1 <h1>, found ${h1Count}`);
    recordPass('live:restored-loan-page', 'HTTP 200, self-canonical, 1 H1, indexable');
  } catch (err) {
    recordFail('live:restored-loan-page', err);
  }

  // 5. Advisory (or strict) check for www -> apex 301 hostname redirect
  try {
    const res = await fetchReadOnly(`${WWW_ORIGIN}/math/percentage-calculator?smoke=1`);
    const loc = res.headers.get('location') || '';
    const isApex301 =
      (res.status === 301 || res.status === 308) &&
      loc === `${LIVE_ORIGIN}/math/percentage-calculator?smoke=1`;
    if (isApex301) {
      recordPass('live:www-redirect', `${res.status} -> ${loc}`);
    } else if (STRICT_WWW_REDIRECT) {
      throw new Error(`Expected 301/308 -> ${LIVE_ORIGIN}/math/percentage-calculator?smoke=1, got HTTP ${res.status} -> ${loc || '(none)'}`);
    } else {
      recordWarn(
        'live:www-redirect',
        `www hostname returned HTTP ${res.status}${loc ? ` -> ${loc}` : ''}. Apply the manual Cloudflare Dashboard Redirect Rule (see docs/RELEASE-SAFEGUARDS.md).`
      );
    }
  } catch (err) {
    if (STRICT_WWW_REDIRECT) recordFail('live:www-redirect', err);
    else recordWarn('live:www-redirect', err.message);
  }
}

async function runLiveBrowserSmoke() {
  if (!browserBin) {
    recordFail('live:browser-percentage', new Error('No Chrome/Chromium/Edge binary found. Set CHROME_PATH.'));
    return;
  }

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'numzyra-live-smoke-'));
  const chrome = spawn(
    browserBin,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );

  let ws;
  try {
    const wsUrl = await new Promise((resolve, reject) => {
      let buf = '';
      let doneFlag = false;
      const done = (u) => {
        if (doneFlag) return;
        doneFlag = true;
        clearTimeout(timer);
        clearInterval(poll);
        resolve(u);
      };
      const dap = path.join(userDataDir, 'DevToolsActivePort');
      const poll = setInterval(() => {
        try {
          if (fs.existsSync(dap)) {
            const lines = fs.readFileSync(dap, 'utf8').trim().split(/\r?\n/);
            if (lines.length >= 2 && lines[0] && lines[1]) {
              done(`ws://127.0.0.1:${lines[0].trim()}${lines[1].trim()}`);
            }
          }
        } catch (_) {}
      }, 100);
      const timer = setTimeout(() => {
        if (doneFlag) return;
        doneFlag = true;
        clearInterval(poll);
        reject(new Error(`Chrome startup timeout: ${buf.slice(0, 200)}`));
      }, 30000);
      chrome.stderr.on('data', (d) => {
        buf += d.toString();
        const m = buf.match(/DevTools listening on (ws:\/\/[^\r\n]+)/);
        if (m) done(m[1]);
      });
    });

    ws = new WebSocket(wsUrl);
    await new Promise((r) => ws.addEventListener('open', r));

    let msgId = 1;
    const pending = new Map();
    const consoleErrors = [];
    const pageExceptions = [];
    const firstPartyNetErrors = [];

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej, t } = pending.get(msg.id);
        clearTimeout(t);
        pending.delete(msg.id);
        msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
        return;
      }
      if (msg.method === 'Runtime.exceptionThrown') {
        pageExceptions.push(msg.params.exceptionDetails?.text || 'RuntimeException');
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        const txt = (msg.params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        if (!isThirdPartyNoise(txt)) consoleErrors.push(txt || 'console.error');
      } else if (msg.method === 'Network.responseReceived') {
        const u = msg.params.response?.url || '';
        const status = msg.params.response?.status || 0;
        if (u.startsWith(LIVE_ORIGIN) && status >= 400) {
          firstPartyNetErrors.push(`HTTP ${status} ${u}`);
        }
      } else if (msg.method === 'Network.loadingFailed') {
        const u = msg.params?.errorText || 'failed';
        if (msg.params?.canceled) return;
        if (!isThirdPartyNoise(u)) {
          // Track only if request URL belongs to LIVE_ORIGIN via requestMap
          const reqUrl = reqUrls.get(msg.params.requestId) || '';
          if (reqUrl.startsWith(LIVE_ORIGIN)) {
            firstPartyNetErrors.push(`FAILED ${reqUrl} (${u})`);
          }
        }
      } else if (msg.method === 'Network.requestWillBeSent') {
        reqUrls.set(msg.params.requestId, msg.params.request?.url || '');
      }
    });

    const reqUrls = new Map();
    const call = (method, params = {}, sessionId, timeoutMs = 20000) =>
      new Promise((res, rej) => {
        const id = msgId++;
        const t = setTimeout(() => {
          pending.delete(id);
          rej(new Error(`CDP timeout: ${method}`));
        }, timeoutMs);
        pending.set(id, { res, rej, t });
        ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
      });

    const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await call('Target.attachToTarget', { targetId, flatten: true });
    await call('Runtime.enable', {}, sessionId);
    await call('Page.enable', {}, sessionId);
    await call('Network.enable', {}, sessionId);

    const targetUrl = `${LIVE_ORIGIN}/math/percentage-calculator`;
    await call('Page.navigate', { url: targetUrl }, sessionId);

    const start = Date.now();
    let ready = false;
    while (Date.now() - start < 25000) {
      const r = await call(
        'Runtime.evaluate',
        {
          expression: 'Boolean(window.__omniAppReady && document.getElementById("view-math")?.dataset?.engineBound === "1" && document.getElementById("pct1-p"))',
          returnByValue: true,
        },
        sessionId
      );
      if (r?.result?.value) {
        ready = true;
        break;
      }
      await new Promise((r) => setTimeout(r, 150));
    }
    if (!ready) throw new Error('Live percentage calculator failed to hydrate & bind within 25s');

    const calcRes = await call(
      'Runtime.evaluate',
      {
        expression: `(() => {
          const p = document.getElementById('pct1-p');
          const y = document.getElementById('pct1-y');
          p.value = '20';
          y.value = '280';
          p.dispatchEvent(new Event('input', { bubbles: true }));
          y.dispatchEvent(new Event('input', { bubbles: true }));
          return (document.getElementById('res-pct-1')?.textContent || '').trim();
        })()`,
        returnByValue: true,
      },
      sessionId
    );
    const val = calcRes?.result?.value || '';
    if (val !== '56') throw new Error(`Expected 20% of 280 = 56 on live site, got "${val}"`);
    recordPass('live:browser-percentage', `20% of 280 = ${val}`);

    if (pageExceptions.length > 0) {
      recordFail('live:browser-exceptions', new Error(pageExceptions.join('; ')));
    } else {
      recordPass('live:browser-exceptions', '0 uncaught exceptions');
    }

    if (consoleErrors.length > 0) {
      recordFail('live:console-errors', new Error(consoleErrors.join('; ')));
    } else {
      recordPass('live:console-errors', '0 first-party console errors');
    }

    if (firstPartyNetErrors.length > 0) {
      recordFail('live:network-errors', new Error(firstPartyNetErrors.join('; ')));
    } else {
      recordPass('live:network-errors', '0 failed first-party requests');
    }
  } catch (err) {
    recordFail('live:browser-percentage', err);
  } finally {
    try { if (ws && ws.readyState === 1) ws.close(); } catch (_) {}
    try {
      if (process.platform === 'win32' && chrome.pid) {
        execFileSync('taskkill', ['/F', '/T', '/PID', String(chrome.pid)], { stdio: 'ignore' });
      } else {
        chrome.kill();
      }
    } catch (_) {}
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
  }
}

async function main() {
  console.log('=== LIVE DEPLOYMENT SMOKE TEST (READ-ONLY) ===');
  console.log(`Target: ${LIVE_ORIGIN} (Note: separate from local build/CI checks)`);
  await runHttpChecks();
  await runLiveBrowserSmoke();
  console.log(JSON.stringify({
    scope: 'LIVE_DEPLOYMENT_SMOKE_TEST_READ_ONLY',
    target: LIVE_ORIGIN,
    status: failed === 0 ? 'PASSED' : 'FAILED',
    totalChecks: passed + failed,
    passedCount: passed,
    failedCount: failed,
    warningCount: warnings.length,
    warnings,
    failures,
  }, null, 2));
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error('LIVE SMOKE FATAL:', err);
  process.exit(1);
});
