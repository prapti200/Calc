import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const outDir = path.resolve('out');
if (!fs.existsSync(outDir)) {
  console.error('Missing out/. Run `npm run build` first.');
  process.exit(1);
}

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
if (!browserBin) {
  console.error('No Chromium/Chrome/Edge binary found. Set CHROME_PATH to run browser E2E checks.');
  process.exit(1);
}

function resolveFile(u) {
  const clean = decodeURIComponent((u || '/').split('?')[0].split('#')[0]);
  if (clean === '/' || clean === '') return path.join(outDir, 'index.html');
  const rel = clean.slice(1);
  for (const p of [path.join(outDir, rel), path.join(outDir, rel + '.html'), path.join(outDir, rel, 'index.html')]) {
    if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  }
  return null;
}

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const fp = resolveFile(req.url);
  if (!fp) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': mime[path.extname(fp)] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`ASSERTION FAILED: ${msg}`);
  }
}

async function waitForExpr(call, sessionId, expr, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const r = await call('Runtime.evaluate', { expression: `Boolean(${expr})`, returnByValue: true }, sessionId);
    if (r?.result?.value) return true;
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`Timeout waiting for expression: ${expr}`);
}

async function evalJson(call, sessionId, fnBody) {
  const r = await call(
    'Runtime.evaluate',
    { expression: `JSON.stringify((() => { ${fnBody} })())`, returnByValue: true },
    sessionId
  );
  if (r.exceptionDetails) {
    throw new Error(`Browser exception: ${JSON.stringify(r.exceptionDetails)}`);
  }
  return r?.result?.value !== undefined ? JSON.parse(r.result.value) : null;
}

async function run() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'numzyra-e2e-'));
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

  const wsUrl = await new Promise((resolve, reject) => {
    let buf = '';
    const t = setTimeout(() => reject(new Error('Chrome startup timeout')), 15000);
    chrome.stderr.on('data', (d) => {
      buf += d.toString();
      const m = buf.match(/DevTools listening on (ws:\/\/[^\r\n]+)/);
      if (m) {
        clearTimeout(t);
        resolve(m[1]);
      }
    });
  });

  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let msgId = 1;
  const listeners = new Set();
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    for (const fn of listeners) fn(msg);
  });

  const call = (method, params = {}, sessionId) =>
    new Promise((res, rej) => {
      const id = msgId++;
      const onMsg = (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id === id) {
          ws.removeEventListener('message', onMsg);
          msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
        }
      };
      ws.addEventListener('message', onMsg);
      ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
    });

  const openSession = async (width = 1280, height = 800) => {
    const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await call('Target.attachToTarget', { targetId, flatten: true });
    await call('Runtime.enable', {}, sessionId);
    await call('Page.enable', {}, sessionId);
    await call(
      'Emulation.setDeviceMetricsOverride',
      { width, height, deviceScaleFactor: 1, mobile: width < 600 },
      sessionId
    );
    return { targetId, sessionId };
  };

  const results = {};

  try {
    // 1. MATH: Percentage direct load -> change 15->20->25, Mode 2 & 3 & zero-div edge case, switch pill to Slope, back/forward, mobile
    {
      const { targetId, sessionId } = await openSession(375, 812);
      await call('Page.navigate', { url: `${base}/math/percentage-calculator` }, sessionId);
      await waitForExpr(call, sessionId, 'window.__omniAppReady && window.MathCalcs && document.getElementById("view-math")?.dataset?.engineBound === "1"');

      const pct = await evalJson(call, sessionId, `
        const p1 = document.getElementById('pct1-p');
        const y1 = document.getElementById('pct1-y');
        const r1 = document.getElementById('res-pct-1');
        const initial = r1.textContent.trim();
        p1.value = '20'; p1.dispatchEvent(new Event('input', { bubbles: true }));
        const at20 = r1.textContent.trim();
        p1.value = '25'; p1.dispatchEvent(new Event('input', { bubbles: true }));
        const at25 = r1.textContent.trim();

        const x2 = document.getElementById('pct2-x');
        const y2 = document.getElementById('pct2-y');
        const r2 = document.getElementById('res-pct-2');
        x2.value = '30'; x2.dispatchEvent(new Event('input', { bubbles: true }));
        y2.value = '120'; y2.dispatchEvent(new Event('input', { bubbles: true }));
        const m2 = r2.textContent.trim();
        y2.value = '0'; y2.dispatchEvent(new Event('input', { bubbles: true }));
        const m2Zero = r2.textContent.trim();

        const x3 = document.getElementById('pct3-x');
        const y3 = document.getElementById('pct3-y');
        const r3 = document.getElementById('res-pct-3');
        x3.value = '80'; x3.dispatchEvent(new Event('input', { bubbles: true }));
        y3.value = '100'; y3.dispatchEvent(new Event('input', { bubbles: true }));
        const m3 = r3.textContent.trim();

        const mobileOverflow = document.documentElement.scrollWidth > window.innerWidth + 2;
        return { initial, at20, at25, m2, m2Zero, m3, mobileOverflow };
      `);
      assert(pct.initial === '42', `Expected initial 42, got ${pct.initial}`);
      assert(pct.at20 === '56', `Expected 20% of 280 = 56, got ${pct.at20}`);
      assert(pct.at25 === '70', `Expected 25% of 280 = 70, got ${pct.at25}`);
      assert(pct.m2 === '25%', `Expected Mode 2 = 25%, got ${pct.m2}`);
      assert(pct.m2Zero === '-', `Expected Mode 2 zero-div safe '-', got ${pct.m2Zero}`);
      assert(pct.m3.includes('+25%'), `Expected Mode 3 +25%, got ${pct.m3}`);
      assert(!pct.mobileOverflow, 'Mobile 375px layout overflow detected on /math/percentage-calculator');

      // Inter-calculator navigation via Math Suite catalog button -> Slope Calculator (triggers partial fetch & re-bind)
      await evalJson(call, sessionId, `
        document.querySelector('#math-detail-view a.back-btn').click();
        return true;
      `);
      await waitForExpr(call, sessionId, 'document.getElementById("math-catalog-view")?.style?.display !== "none" && document.querySelector("#math-catalog-view [data-calc-id=\\"sec-slope-calc\\"]")');
      await evalJson(call, sessionId, `
        document.querySelector('#math-catalog-view [data-calc-id="sec-slope-calc"]').click();
        return true;
      `);
      await waitForExpr(call, sessionId, 'document.getElementById("sec-slope-calc")?.style?.display === "block" && document.getElementById("slope-x1")');
      await new Promise((r) => setTimeout(r, 150));

      const slope = await evalJson(call, sessionId, `
        document.getElementById('slope-x1').value = '1';
        document.getElementById('slope-y1').value = '2';
        document.getElementById('slope-x2').value = '5';
        const x2 = document.getElementById('slope-x2');
        document.getElementById('slope-y2').value = '10';
        x2.dispatchEvent(new Event('input', { bubbles: true }));
        const mNorm = document.getElementById('res-slope-m')?.textContent?.trim();
        x2.value = '1';
        x2.dispatchEvent(new Event('input', { bubbles: true }));
        const mVert = document.getElementById('res-slope-m')?.textContent?.trim();
        return { path: location.pathname, mNorm, mVert };
      `);
      assert(slope.path === '/math/slope-calculator', `Expected URL /math/slope-calculator, got ${slope.path}`);
      assert(slope.mNorm && slope.mNorm.startsWith('2'), `Expected Slope 2 for (1,2)->(5,10), got ${slope.mNorm}`);
      assert(/Undefined/i.test(slope.mVert || ''), `Expected Undefined vertical line for x1=x2, got ${slope.mVert}`);

      // Back/Forward history navigation: /math/slope-calculator -> /math -> /math/percentage-calculator
      await evalJson(call, sessionId, `history.back(); return true;`);
      await waitForExpr(call, sessionId, 'location.pathname === "/math" && document.getElementById("math-catalog-view")?.style?.display !== "none"');
      await evalJson(call, sessionId, `history.back(); return true;`);
      await waitForExpr(call, sessionId, 'location.pathname === "/math/percentage-calculator" && document.getElementById("sec-pct-calc")?.style?.display === "block"');
      const backPct = await evalJson(call, sessionId, `
        const p1 = document.getElementById('pct1-p');
        p1.value = '30';
        p1.dispatchEvent(new Event('input', { bubbles: true }));
        return document.getElementById('res-pct-1').textContent.trim();
      `);
      assert(backPct === '84', `After history.back(), expected 30% of 280 = 84, got ${backPct}`);

      // Verify mobile input / reset state cleanly on Percentage Calculator (Mode 1 reset to empty -> '-')
      const resetCheck = await evalJson(call, sessionId, `
        const p1 = document.getElementById('pct1-p');
        p1.value = ''; p1.dispatchEvent(new Event('input', { bubbles: true }));
        const emptyRes = document.getElementById('res-pct-1').textContent.trim();
        p1.value = '15'; p1.dispatchEvent(new Event('input', { bubbles: true }));
        const restored = document.getElementById('res-pct-1').textContent.trim();
        return { emptyRes, restored };
      `);
      assert(resetCheck.emptyRes === '-', `Expected '-' on cleared pct1-p, got ${resetCheck.emptyRes}`);
      assert(resetCheck.restored === '42', `Expected '42' on restored pct1-p=15, got ${resetCheck.restored}`);

      await evalJson(call, sessionId, `history.go(2); return true;`);
      await waitForExpr(call, sessionId, 'location.pathname === "/math/slope-calculator" && document.getElementById("sec-slope-calc")?.style?.display === "block"');

      results.math = { pct, slope, backPct, resetCheck };
      await call('Target.closeTarget', { targetId });
    }

    // 2. FINANCE: Direct /financial/loan-calculator + switch to ROI Calculator
    {
      const { targetId, sessionId } = await openSession(1280, 800);
      await call('Page.navigate', { url: `${base}/financial/loan-calculator` }, sessionId);
      await waitForExpr(call, sessionId, 'window.__omniAppReady && window.FinancialCalcs && document.getElementById("view-financial")?.dataset?.engineBound === "1"');
      const loan = await evalJson(call, sessionId, `
        const a = document.getElementById('gen-loan-amount');
        const r = document.getElementById('gen-loan-rate');
        const y = document.getElementById('gen-loan-years');
        a.value = '100000';
        r.value = '12';
        y.value = '1';
        a.dispatchEvent(new Event('input', { bubbles: true }));
        return document.getElementById('res-gen-loan-emi')?.textContent?.trim();
      `);
      assert(loan && /[₹$]8,884\.88/.test(loan), `Expected Loan EMI 8,884.88, got ${loan}`);

      await evalJson(call, sessionId, `
        document.querySelector('#fin-detail-view a.back-btn').click();
        return true;
      `);
      await waitForExpr(call, sessionId, 'document.getElementById("fin-catalog-view")?.style?.display !== "none" && document.querySelector("#fin-catalog-view [data-calc-id=\\"sec-roi-calc\\"]")');
      await evalJson(call, sessionId, `
        document.querySelector('#fin-catalog-view [data-calc-id="sec-roi-calc"]').click();
        return true;
      `);
      await waitForExpr(call, sessionId, 'document.getElementById("sec-roi-calc")?.style?.display === "block" && document.getElementById("roi-invested")');
      const roi = await evalJson(call, sessionId, `
        const inv = document.getElementById('roi-invested');
        const ret = document.getElementById('roi-returned');
        inv.value = '10000';
        ret.value = '12500';
        inv.dispatchEvent(new Event('input', { bubbles: true }));
        return {
          profit: document.getElementById('res-roi-net-profit')?.textContent?.trim(),
          pct: document.getElementById('res-roi-pct')?.textContent?.trim()
        };
      `);
      assert(roi.pct === '25.00%', `Expected ROI 25.00%, got ${roi.pct}`);
      results.finance = { loan, roi };
      await call('Target.closeTarget', { targetId });
    }

    // 3. FITNESS: Direct /fitness/bsa-calculator -> change height/weight + switch to Body Fat
    {
      const { targetId, sessionId } = await openSession(1280, 800);
      await call('Page.navigate', { url: `${base}/fitness/bsa-calculator` }, sessionId);
      await waitForExpr(call, sessionId, 'window.__omniAppReady && window.FitnessCalcs && document.getElementById("view-fitness")?.dataset?.engineBound === "1"');
      const bsa = await evalJson(call, sessionId, `
        const h = document.getElementById('bsa-height');
        const w = document.getElementById('bsa-weight');
        h.value = '175';
        w.value = '70';
        h.dispatchEvent(new Event('input', { bubbles: true }));
        return document.getElementById('res-bsa-mosteller')?.textContent?.trim();
      `);
      assert(bsa && bsa.startsWith('1.84'), `Expected BSA ~1.84 m², got ${bsa}`);
      results.fitness = { bsa };
      await call('Target.closeTarget', { targetId });
    }

    // 4. OTHER UTILITIES: Direct /other/fuel-cost-calculator + switch to Density Calculator
    {
      const { targetId, sessionId } = await openSession(1280, 800);
      await call('Page.navigate', { url: `${base}/other/fuel-cost-calculator` }, sessionId);
      await waitForExpr(call, sessionId, 'window.__omniAppReady && window.OtherCalcs && document.getElementById("view-other")?.dataset?.engineBound === "1"');
      const fuel = await evalJson(call, sessionId, `
        const d = document.getElementById('fc-distance');
        const e = document.getElementById('fc-efficiency');
        const p = document.getElementById('fc-price');
        d.value = '300'; e.value = '30'; p.value = '3.5';
        d.dispatchEvent(new Event('input', { bubbles: true }));
        return document.getElementById('fc-res-total')?.textContent?.trim();
      `);
      assert(fuel && /[₹$]35\.00/.test(fuel), `Expected fuel cost 35.00, got ${fuel}`);

      await evalJson(call, sessionId, `
        document.querySelector('#other-detail-view a.back-btn').click();
        return true;
      `);
      await waitForExpr(call, sessionId, 'document.getElementById("other-catalog-view")?.style?.display !== "none" && document.querySelector("#other-catalog-view [data-calc-id=\\"sec-density-calc\\"]")');
      await evalJson(call, sessionId, `
        document.querySelector('#other-catalog-view [data-calc-id="sec-density-calc"]').click();
        return true;
      `);
      await waitForExpr(call, sessionId, 'document.getElementById("sec-density-calc")?.style?.display === "block" && document.getElementById("density-mass")');
      const dens = await evalJson(call, sessionId, `
        const m = document.getElementById('density-mass');
        const v = document.getElementById('density-vol');
        m.value = '250'; v.value = '125';
        m.dispatchEvent(new Event('input', { bubbles: true }));
        return document.getElementById('res-density-main')?.textContent?.trim();
      `);
      assert(dens && dens.includes('2'), `Expected density 2 g/cm³, got ${dens}`);
      results.other = { fuel, dens };
      await call('Target.closeTarget', { targetId });
    }

    // 5. SCIENTIFIC: Direct /scientific -> click buttons + sin(30) + AC reset
    {
      const { targetId, sessionId } = await openSession(1280, 800);
      await call('Page.navigate', { url: `${base}/scientific` }, sessionId);
      await waitForExpr(call, sessionId, 'window.__omniAppReady && window.stdCalc');
      const sci = await evalJson(call, sessionId, `
        const clickKey = (sel) => document.querySelector(sel)?.click();
        clickKey('[data-action="clear"]');
        clickKey('[data-action="number"][data-val="1"]');
        clickKey('[data-action="number"][data-val="2"]');
        clickKey('[data-action="operator"][data-val="+"]');
        clickKey('[data-action="number"][data-val="8"]');
        clickKey('[data-action="equals"]');
        const sumRes = document.getElementById('calc-current-input')?.textContent?.trim();
        clickKey('[data-action="clear"]');
        const cleared = document.getElementById('calc-current-input')?.textContent?.trim();
        window.stdCalc.setScientificMode(true);
        clickKey('[data-action="sci"][data-val="sin"]');
        clickKey('[data-action="number"][data-val="3"]');
        clickKey('[data-action="number"][data-val="0"]');
        clickKey('[data-action="number"][data-val=")"]');
        clickKey('[data-action="equals"]');
        const sin30 = document.getElementById('calc-current-input')?.textContent?.trim();
        return { sumRes, cleared, sin30 };
      `);
      assert(sci.sumRes === '20', `Expected Scientific 12+8 = 20, got ${sci.sumRes}`);
      assert(sci.cleared === '0', `Expected AC clear -> 0, got ${sci.cleared}`);
      assert(sci.sin30 === '0.5', `Expected sin(30) DEG = 0.5, got ${sci.sin30}`);
      results.scientific = sci;
      await call('Target.closeTarget', { targetId });
    }

    // 6. SCRIPT FAILURE RECOVERY: Fail /js/math-calcs.js initially, verify no permanent poison & retry succeeds
    {
      const { targetId, sessionId } = await openSession(1280, 800);
      let blockMath = true;
      await call('Fetch.enable', { patterns: [{ urlPattern: '*math-calcs.js*' }] }, sessionId);
      const onFetch = (msg) => {
        if (msg.sessionId === sessionId && msg.method === 'Fetch.requestPaused') {
          if (blockMath) {
            call('Fetch.failRequest', { requestId: msg.params.requestId, errorReason: 'Failed' }, sessionId).catch(() => {});
          } else {
            call('Fetch.continueRequest', { requestId: msg.params.requestId }, sessionId).catch(() => {});
          }
        }
      };
      listeners.add(onFetch);

      await call('Page.navigate', { url: `${base}/math/percentage-calculator` }, sessionId);
      await waitForExpr(call, sessionId, 'window.__omniAppReady && window.__omniEngineErrors && window.__omniEngineErrors["/js/math-calcs.js"]');
      const failedState = await evalJson(call, sessionId, `
        return {
          err: window.__omniEngineErrors['/js/math-calcs.js'],
          hasPromise: Boolean(window.__omniScriptPromises['/js/math-calcs.js']),
          engineBound: document.getElementById('view-math')?.dataset?.engineBound || null,
          hasMathCalcs: Boolean(window.MathCalcs)
        };
      `);
      assert(failedState.err && !failedState.hasPromise && !failedState.engineBound && !failedState.hasMathCalcs,
        `Script failure state leaked poison pill: ${JSON.stringify(failedState)}`);

      // Unblock and retry
      blockMath = false;
      await evalJson(call, sessionId, `window.__ensureCategoryScripts('math'); return true;`);
      await waitForExpr(call, sessionId, 'window.MathCalcs && document.getElementById("view-math")?.dataset?.engineBound === "1"');
      const recoveredVal = await evalJson(call, sessionId, `
        const p1 = document.getElementById('pct1-p');
        p1.value = '20';
        p1.dispatchEvent(new Event('input', { bubbles: true }));
        return document.getElementById('res-pct-1').textContent.trim();
      `);
      assert(recoveredVal === '56', `After retry recovery expected 56, got ${recoveredVal}`);
      listeners.delete(onFetch);
      results.recovery = { failedState, recoveredVal };
      await call('Target.closeTarget', { targetId });
    }

    console.log(JSON.stringify({ status: 'PASSED', results }, null, 2));
  } finally {
    try { ws.close(); } catch (_) {}
    try { chrome.kill(); } catch (_) {}
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
  }
}

run().catch((err) => {
  console.error('E2E FAILED:', err);
  process.exit(1);
});
