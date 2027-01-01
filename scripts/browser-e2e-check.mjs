import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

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

async function waitForExpr(call, sessionId, expr, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const r = await call('Runtime.evaluate', { expression: `Boolean(${expr})`, returnByValue: true }, sessionId);
    if (r?.result?.value) return true;
    await new Promise((r) => setTimeout(r, 80));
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

// All 45 canonical calculator routes with independent numerical test cases & bad/empty edge checks
const CALC_TEST_MATRIX = [
  // Finance (8)
  {
    route: '/financial/loan-calculator',
    suite: 'financial',
    inputs: { 'gen-loan-amount': '100000', 'gen-loan-rate': '12', 'gen-loan-years': '1' },
    outId: 'res-gen-loan-emi',
    check: (v) => /[₹$]8,884\.88/.test(v),
    edgeInput: { 'gen-loan-amount': '0', 'gen-loan-rate': '0' },
  },
  {
    route: '/financial/bike-emi-calculator',
    suite: 'financial',
    inputs: { 'loan-amount': '100000', 'loan-rate': '12', 'loan-years': '1' },
    outId: 'res-loan-emi',
    check: (v) => /[₹$]8,884\.88/.test(v),
    edgeInput: { 'loan-amount': '0' },
  },
  {
    route: '/financial/inflation-calculator',
    suite: 'financial',
    inputs: { 'inf-amount': '100000', 'inf-rate': '10', 'inf-years': '2' },
    outId: 'res-inf-cost',
    check: (v) => /1,21,000|121,000/.test(v),
    edgeInput: { 'inf-amount': '0', 'inf-rate': '0' },
  },
  {
    route: '/financial/heloc-calculator',
    suite: 'financial',
    inputs: { 'heloc-draw-amount': '50000', 'heloc-rate': '7.5', 'heloc-draw-years': '10', 'heloc-repay-years': '20' },
    outId: 'res-heloc-draw-payment',
    check: (v) => /312\.50/.test(v),
    edgeInput: { 'heloc-draw-amount': '0' },
  },
  {
    route: '/financial/salary-calculator',
    suite: 'financial',
    inputs: { 'sal-ctc-input': '1200000' },
    outId: 'res-sal-inhand-monthly',
    check: (v) => /₹[\d,]+/.test(v) && !/₹0\b/.test(v),
    edgeInput: { 'sal-ctc-input': '0' },
  },
  {
    route: '/financial/roi-calculator',
    suite: 'financial',
    inputs: { 'roi-invested': '10000', 'roi-returned': '12500' },
    outId: 'res-roi-pct',
    check: (v) => v === '25.00%',
    edgeInput: { 'roi-invested': '0' },
  },
  {
    route: '/financial/sip-calculator',
    suite: 'financial',
    inputs: { 'sip-amount': '1000', 'sip-rate': '0', 'sip-years': '1' },
    outId: 'res-sip-maturity',
    check: (v) => /12,000/.test(v),
    edgeInput: { 'sip-amount': '0' },
  },
  {
    route: '/financial/price-discount-calculator',
    suite: 'financial',
    inputs: { 'disc-price': '120', 'disc-percent': '25', 'disc-coupon': '0', 'disc-tax': '0' },
    outId: 'res-disc-final',
    check: (v) => /90\.00/.test(v),
    edgeInput: { 'disc-price': '0' },
  },

  // Fitness (6)
  {
    route: '/fitness/body-fat-calculator',
    suite: 'fitness',
    inputs: { 'bf-age': '30', 'bf-height': '175', 'bf-neck': '38', 'bf-waist': '85', 'bf-weight': '75' },
    outId: 'res-bf-val',
    check: (v) => {
      // Independent US Navy Male formula: 495 / (1.0324 - 0.19077*log10(waist-neck) + 0.15456*log10(height)) - 450
      const expected = 495 / (1.0324 - 0.19077 * Math.log10(85 - 38) + 0.15456 * Math.log10(175)) - 450;
      const got = parseFloat(v);
      return Number.isFinite(got) && Math.abs(got - expected) <= 0.15;
    },
    edgeInput: { 'bf-waist': '' },
  },
  {
    route: '/fitness/pregnancy-weight-gain-calculator',
    suite: 'fitness',
    inputs: { 'pw-pre-weight': '60', 'pw-pre-height': '165', 'pw-cur-weight': '66', 'pw-week': '20' },
    outId: 'res-pw-pre-bmi',
    check: (v) => Math.abs(parseFloat(v) - 22) <= 0.1,
    edgeInput: { 'pw-pre-weight': '' },
  },
  {
    route: '/fitness/ovulation-calculator',
    suite: 'fitness',
    inputs: { 'ov-lmp-date': '2026-05-01', 'ov-cycle-len': '28', 'ov-luteal-len': '14' },
    outId: 'res-ov-date',
    check: (v) => /May\s+15/i.test(v),
    edgeInput: { 'ov-cycle-len': '' },
  },
  {
    route: '/fitness/period-calculator',
    suite: 'fitness',
    action: () => `
      const now = new Date();
      const lmp = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 10);
      const pad = (n) => String(n).padStart(2, '0');
      const inp = document.getElementById('period-lmp-date');
      const cyc = document.getElementById('period-cycle-len');
      inp.value = lmp.getFullYear() + '-' + pad(lmp.getMonth() + 1) + '-' + pad(lmp.getDate());
      cyc.value = '28';
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    `,
    outId: 'res-period-next-date',
    check: (v) => {
      const now = new Date();
      const expected = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 18);
      const expStr = expected.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      return v.includes(expStr);
    },
    edgeInput: { 'period-cycle-len': '' },
  },
  {
    route: '/fitness/protein-calculator',
    suite: 'fitness',
    inputs: { 'prot-weight': '75', 'prot-goal': 'strength' },
    outId: 'res-prot-daily-g',
    check: (v) => v === '150 g / day',
    edgeInput: { 'prot-weight': '0' },
  },
  {
    route: '/fitness/bsa-calculator',
    suite: 'fitness',
    inputs: { 'bsa-height': '175', 'bsa-weight': '70' },
    outId: 'res-bsa-mosteller',
    check: (v) => /^1\.84/.test(v),
    edgeInput: { 'bsa-height': '0' },
  },

  // Math (21)
  {
    route: '/math/percentage-calculator',
    suite: 'math',
    inputs: { 'pct1-p': '20', 'pct1-y': '280' },
    outId: 'res-pct-1',
    check: (v) => v === '56',
    edgeInput: { 'pct1-p': '' },
  },
  {
    route: '/math/gcd-calculator',
    suite: 'math',
    inputs: { 'gcd-input': '24, 36, 60' },
    outId: 'res-gcd-val',
    check: (v) => v === '12',
    edgeInput: { 'gcd-input': 'abc' },
  },
  {
    route: '/math/statistics-calculator',
    suite: 'math',
    inputs: { 'stats-input': '10, 20, 30, 40, 50' },
    outId: 'res-stats-mean',
    check: (v) => Math.abs(parseFloat(v) - 30) < 1e-6,
    edgeInput: { 'stats-input': '' },
  },
  {
    route: '/math/binary-calculator',
    suite: 'math',
    inputs: { 'bin-val1': '1010', 'bin-op': 'ADD', 'bin-val2': '0110' },
    outId: 'res-bin-val',
    check: (v) => v.replace(/\s+/g, '') === '10000',
    edgeInput: { 'bin-val1': '' },
  },
  {
    route: '/math/hex-calculator',
    suite: 'math',
    inputs: { 'hex-val1': '1A', 'hex-op': 'ADD', 'hex-val2': '06' },
    outId: 'res-hex-val',
    check: (v) => /^(?:0x)?20$/i.test(v),
    edgeInput: { 'hex-val1': '' },
  },
  {
    route: '/math/half-life-calculator',
    suite: 'math',
    inputs: { 'hl-initial': '100', 'hl-halflife': '5', 'hl-time': '15' },
    outId: 'res-hl-remaining',
    check: (v) => /^12\.5/.test(v),
    edgeInput: { 'hl-halflife': '0' },
  },
  {
    route: '/math/log-calculator',
    suite: 'math',
    inputs: { 'log-base-type': '10', 'log-x': '1000' },
    outId: 'res-log-val',
    check: (v) => Math.abs(parseFloat(v) - 3) < 1e-6,
    edgeInput: { 'log-x': '-5' },
  },
  {
    route: '/math/ratio-calculator',
    suite: 'math',
    inputs: { 'ratio-a': '16', 'ratio-b': '9', 'ratio-c': '1920' },
    outId: 'res-ratio-d',
    check: (v) => /1080/.test(v),
    edgeInput: { 'ratio-a': '0' },
  },
  {
    route: '/math/root-calculator',
    suite: 'math',
    inputs: { 'root-x': '144', 'root-n': '2' },
    outId: 'res-root-val',
    check: (v) => Math.abs(parseFloat(v) - 12) < 1e-6,
    edgeInput: { 'root-x': '-9', 'root-n': '2' },
  },
  {
    route: '/math/least-common-multiple-calculator',
    suite: 'math',
    inputs: { 'lcm-input': '12, 18' },
    outId: 'res-lcm-main',
    check: (v) => v === '36',
    edgeInput: { 'lcm-input': '' },
  },
  {
    route: '/math/greatest-common-factor-calculator',
    suite: 'math',
    inputs: { 'gcf-input': '48, 180' },
    outId: 'res-gcf-main',
    check: (v) => v === '12',
    edgeInput: { 'gcf-input': '' },
  },
  {
    route: '/math/factor-calculator',
    suite: 'math',
    inputs: { 'factor-n': '12' },
    outId: 'res-factor-main',
    check: (v) => v === '1, 2, 3, 4, 6, 12',
    edgeInput: { 'factor-n': '0' },
  },
  {
    route: '/math/scientific-notation-calculator',
    suite: 'math',
    inputs: { 'scin-val': '1234500' },
    outId: 'res-scin-main',
    check: (v) => /1\.2345/.test(v) && /6/.test(v),
    edgeInput: { 'scin-val': '' },
  },
  {
    route: '/math/volume-calculator',
    suite: 'math',
    inputs: { 'vol-shape': 'cube', 'vol-p1': '3' },
    outId: 'res-vol-value',
    check: (v) => /^27/.test(v),
    edgeInput: { 'vol-p1': '0' },
  },
  {
    route: '/math/slope-calculator',
    suite: 'math',
    inputs: { 'slope-x1': '1', 'slope-y1': '2', 'slope-x2': '5', 'slope-y2': '10' },
    outId: 'res-slope-m',
    check: (v) => v.startsWith('2'),
    edgeInput: { 'slope-x1': '3', 'slope-x2': '3' },
  },
  {
    route: '/math/area-calculator',
    suite: 'math',
    inputs: { 'area-shape': 'rectangle', 'area-p1': '7', 'area-p2': '6' },
    outId: 'res-area-val',
    check: (v) => /^42/.test(v),
    edgeInput: { 'area-p1': '' },
  },
  {
    route: '/math/distance-calculator',
    suite: 'math',
    inputs: { 'dist-dim': '2d', 'dist-x1': '1', 'dist-y1': '2', 'dist-x2': '4', 'dist-y2': '6' },
    outId: 'res-dist-val',
    check: (v) => /^5/.test(v),
    edgeInput: { 'dist-x1': '' },
  },
  {
    route: '/math/circle-calculator',
    suite: 'math',
    inputs: { 'circ-mode': 'r', 'circ-input-val': '7' },
    outId: 'res-circ-a',
    check: (v) => /153\.9/.test(v),
    edgeInput: { 'circ-input-val': '0' },
  },
  {
    route: '/math/surface-area-calculator',
    suite: 'math',
    inputs: { 'sa-shape': 'cube', 'sa-p1': '4' },
    outId: 'res-sa-total',
    check: (v) => /^96/.test(v),
    edgeInput: { 'sa-p1': '0' },
  },
  {
    route: '/math/pythagorean-theorem-calculator',
    suite: 'math',
    inputs: { 'pyth-solve-mode': 'c', 'pyth-a': '5', 'pyth-b': '12' },
    outId: 'res-pyth-hyp',
    check: (v) => /^13/.test(v),
    edgeInput: { 'pyth-a': '0' },
  },
  {
    route: '/math/right-triangle-calculator',
    suite: 'math',
    inputs: { 'rt-mode': 'legs', 'rt-p1': '3', 'rt-p2': '4' },
    outId: 'res-rt-area',
    check: (v) => /^6/.test(v),
    edgeInput: { 'rt-p1': '0' },
  },

  // Other / Utilities (8)
  {
    route: '/utility/gpa-calculator',
    suite: 'other',
    action: () => `
      document.getElementById('add-course-btn')?.click();
      return true;
    `,
    outId: 'res-gpa-val',
    check: (v) => v === (68 / 18).toFixed(2), // 4×4 + 4×3.7 + 4×3.3 + 3×4 + 3×4
    edgeAction: () => true,
  },
  {
    route: '/other/stair-calculator',
    suite: 'other',
    inputs: { 'stair-rise': '108', 'stair-target-riser': '7.5', 'stair-tread': '10' },
    outId: 'res-stair-risers',
    check: (v) => /^14\b/.test(v),
    edgeInput: { 'stair-rise': '0' },
  },
  {
    route: '/other/gravel-calculator',
    suite: 'other',
    inputs: { 'gravel-l': '20', 'gravel-w': '10', 'gravel-depth': '3', 'gravel-density': '1.4' },
    outId: 'res-gravel-yds',
    check: (v) => /1\.85/.test(v),
    edgeInput: { 'gravel-l': '0' },
  },
  {
    route: '/other/density-calculator',
    suite: 'other',
    inputs: { 'density-solve': 'density', 'density-mass': '250', 'density-vol': '125' },
    outId: 'res-density-main',
    check: (v) => v.includes('2.0000'),
    edgeInput: { 'density-vol': '0' },
  },
  {
    route: '/utility/grade-calculator',
    suite: 'other',
    inputs: { 'grade-current': '86', 'grade-desired': '88', 'grade-weight': '20' },
    outId: 'res-grade-primary',
    check: (v) => /96\.0%/.test(v),
    edgeInput: { 'grade-weight': '0' },
  },
  {
    route: '/utility/bra-size-calculator',
    suite: 'other',
    inputs: { 'bra-snug': '30', 'bra-loose': '31', 'bra-standing': '35', 'bra-leaning': '35' },
    outId: 'res-bra-us',
    check: (v) => v === '32C',
    edgeInput: { 'bra-snug': '0' },
  },
  {
    route: '/other/fuel-cost-calculator',
    suite: 'other',
    inputs: { 'fc-distance': '300', 'fc-unit-dist': 'miles', 'fc-efficiency': '30', 'fc-unit-eff': 'mpg-us', 'fc-price': '3.5', 'fc-price-unit': 'gallon' },
    outId: 'fc-res-total',
    check: (v) => v === '$35.00',
    edgeInput: { 'fc-efficiency': '0' },
  },
  {
    route: '/other/mileage-calculator',
    suite: 'other',
    inputs: { 'mc-miles': '100', 'mc-rate': '0.70', 'mc-tolls': '10' },
    outId: 'mc-res-total',
    check: (v) => /80\.00/.test(v),
    edgeInput: { 'mc-miles': '0' },
  },

  // Standard / Scientific (2)
  {
    route: '/standard-calculator',
    suite: 'standard',
    action: () => `
      document.querySelector('[data-action="clear"]')?.click();
      document.querySelector('[data-action="number"][data-val="9"]')?.click();
      document.querySelector('[data-action="operator"][data-val="×"]')?.click();
      document.querySelector('[data-action="number"][data-val="7"]')?.click();
      document.querySelector('[data-action="equals"]')?.click();
      return true;
    `,
    outId: 'calc-current-input',
    check: (v) => v === '63',
    edgeAction: () => `document.querySelector('[data-action="clear"]')?.click(); return true;`,
  },
  {
    route: '/scientific',
    suite: 'standard',
    action: () => `
      window.stdCalc.setScientificMode(true);
      document.querySelector('[data-action="clear"]')?.click();
      document.querySelector('[data-action="sci"][data-val="sin"]')?.click();
      document.querySelector('[data-action="number"][data-val="3"]')?.click();
      document.querySelector('[data-action="number"][data-val="0"]')?.click();
      document.querySelector('[data-action="number"][data-val=")"]')?.click();
      document.querySelector('[data-action="equals"]')?.click();
      return true;
    `,
    outId: 'calc-current-input',
    check: (v) => v === '0.5',
    edgeAction: () => `document.querySelector('[data-action="clear"]')?.click(); return true;`,
  },
];

async function run() {
  let userDataDir = null;
  let chrome = null;
  let ws = null;
  let call = null;

  const stopChrome = () => {
    if (!chrome || chrome.exitCode !== null) return;
    try {
      if (process.platform === 'win32' && chrome.pid) {
        execFileSync('taskkill', ['/F', '/T', '/PID', String(chrome.pid)], { stdio: 'ignore' });
      } else if (chrome.pid) {
        try {
          process.kill(-chrome.pid, 'SIGTERM');
        } catch (_) {
          chrome.kill('SIGTERM');
        }
        setTimeout(() => {
          if (chrome && chrome.exitCode === null) {
            try { process.kill(-chrome.pid, 'SIGKILL'); } catch (_) {}
            try { chrome.kill('SIGKILL'); } catch (_) {}
          }
        }, 1500).unref();
      }
    } catch (_) {}
  };

  try {
    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    const { port } = server.address();
    const base = `http://127.0.0.1:${port}`;

    userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'numzyra-e2e-full-'));
    const chromeArgs = [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
    ];
    if (process.platform === 'linux') {
      chromeArgs.push('--disable-dev-shm-usage');
    }
    chromeArgs.push('about:blank');

    chrome = spawn(browserBin, chromeArgs, {
      stdio: ['ignore', 'ignore', 'pipe'],
      detached: process.platform !== 'win32',
    });

    const wsUrl = await new Promise((resolve, reject) => {
      let stderrBuf = '';
      let settled = false;
      const cleanupTimers = () => {
        clearTimeout(t);
        clearInterval(poll);
      };
      const done = (url) => {
        if (settled) return;
        settled = true;
        cleanupTimers();
        resolve(url);
      };
      const failStart = (reason) => {
        if (settled) return;
        settled = true;
        cleanupTimers();
        const diag = [
          `reason=${reason}`,
          `binary=${browserBin}`,
          `platform=${process.platform}`,
          `args=${JSON.stringify(chromeArgs)}`,
          stderrBuf.trim() ? `stderr:\n${stderrBuf.trim()}` : 'stderr=(empty)',
        ].join('\n');
        reject(new Error(`Chrome startup failed:\n${diag}`));
      };
      const dapPath = path.join(userDataDir, 'DevToolsActivePort');
      const poll = setInterval(() => {
        try {
          if (fs.existsSync(dapPath)) {
            const lines = fs.readFileSync(dapPath, 'utf8').trim().split(/\r?\n/);
            if (lines.length >= 2 && lines[0] && lines[1]) {
              done(`ws://127.0.0.1:${lines[0].trim()}${lines[1].trim()}`);
            }
          }
        } catch (_) {}
      }, 100);
      const t = setTimeout(() => {
        failStart('startup timeout (30000ms)');
      }, 30000);
      chrome.stderr.on('data', (d) => {
        stderrBuf += d.toString();
        const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\r\n]+)/);
        if (m) done(m[1]);
      });
      chrome.once('error', (err) => {
        failStart(`spawn error: ${err.message}`);
      });
      chrome.once('exit', (code, signal) => {
        failStart(`process exited early (code=${code}, signal=${signal})`);
      });
    });

    ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error(`WebSocket open timeout for ${wsUrl}`)), 10000);
      ws.addEventListener('open', () => { clearTimeout(t); resolve(); }, { once: true });
      ws.addEventListener('error', (ev) => { clearTimeout(t); reject(new Error(`WebSocket error: ${ev?.message || 'connection failed'}`)); }, { once: true });
    });
    let msgId = 1;
    const listeners = new Set();
    const pendingCalls = new Map();
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pendingCalls.has(msg.id)) {
        const { res, rej, timer } = pendingCalls.get(msg.id);
        clearTimeout(timer);
        pendingCalls.delete(msg.id);
        msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
        return;
      }
      for (const fn of listeners) fn(msg);
    });

    call = (method, params = {}, sessionId, timeoutMs = 15000) =>
      new Promise((res, rej) => {
        const id = msgId++;
        const timer = setTimeout(() => {
          pendingCalls.delete(id);
          rej(new Error(`CDP timeout calling ${method}`));
        }, timeoutMs);
        pendingCalls.set(id, { res, rej, timer });
        ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
      });

    // Confirm browser readiness via CDP before creating test tabs
    const versionInfo = await call('Browser.getVersion');
    console.log(`Browser ready: ${versionInfo.product} (${browserBin})`);

    let passedCount = 0;
    let failedCount = 0;
    const failures = [];
    const passCases = [];

    const recordPass = (name, detail) => {
      passedCount++;
      passCases.push({ name, detail });
    };
    const recordFail = (name, err) => {
      failedCount++;
      failures.push({ name, error: String(err?.message || err) });
      console.error(`FAIL [${name}]: ${err?.message || err}`);
    };

    // Reuse a fast configured tab helper; intercept only external ad/analytics hosts so local static assets stream cleanly without CDP IPC stalls
    let blockMathScript = false;
    const setupTab = async (width = 1280, height = 800, interceptMath = false) => {
      const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await call('Target.attachToTarget', { targetId, flatten: true });
      await call('Runtime.enable', {}, sessionId);
      await call('Page.enable', {}, sessionId);
      const patterns = [
        { urlPattern: '*googlesyndication*' },
        { urlPattern: '*googletagmanager*' },
        { urlPattern: '*google-analytics*' },
        { urlPattern: '*doubleclick*' },
      ];
      if (interceptMath) patterns.push({ urlPattern: '*math-calcs.js*' });
      await call('Fetch.enable', { patterns }, sessionId);
      const localErrors = [];
      const onMsg = (msg) => {
        if (msg.sessionId !== sessionId) return;
        if (msg.method === 'Fetch.requestPaused') {
          const u = msg.params.request.url;
          if (!u.startsWith(base)) {
            call('Fetch.failRequest', { requestId: msg.params.requestId, errorReason: 'Aborted' }, sessionId).catch(() => {});
            return;
          }
          if (blockMathScript && u.includes('math-calcs.js')) {
            call('Fetch.failRequest', { requestId: msg.params.requestId, errorReason: 'Failed' }, sessionId).catch(() => {});
            return;
          }
          call('Fetch.continueRequest', { requestId: msg.params.requestId }, sessionId).catch(() => {});
        } else if (msg.method === 'Runtime.exceptionThrown') {
          localErrors.push(msg.params.exceptionDetails?.text || 'RuntimeException');
        }
      };
      listeners.add(onMsg);
      await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 }, sessionId);
      return {
        targetId,
        sessionId,
        localErrors,
        close: async () => {
          listeners.delete(onMsg);
          await call('Target.closeTarget', { targetId }).catch(() => {});
        },
      };
    };
    // PART A: Direct URL load + numerical verification + empty/zero/bad input edge test for EVERY ONE of the 45 calculators
    const tab = await setupTab(1280, 800);
    for (const tc of CALC_TEST_MATRIX) {
      if (process.env.TEST_PROGRESS) console.log(tc.route);
      try {
        tab.localErrors.length = 0;
        await call('Page.navigate', { url: `${base}${tc.route}` }, tab.sessionId);
        const readyExpr =
          tc.suite === 'standard'
            ? 'window.__omniAppReady && window.stdCalc'
            : `window.__omniAppReady && document.getElementById("view-${tc.suite}")?.dataset?.engineBound === "1"`;
        await waitForExpr(call, tab.sessionId, readyExpr);

        if (tc.action) {
          await evalJson(call, tab.sessionId, tc.action());
        } else {
          await evalJson(
            call,
            tab.sessionId,
            `
            const entries = ${JSON.stringify(Object.entries(tc.inputs || {}))};
            for (const [id, val] of entries) {
              const el = document.getElementById(id);
              if (!el) throw new Error('Missing input ' + id);
              el.value = val;
              el.dispatchEvent(new Event('input', { bubbles: true }));
              el.dispatchEvent(new Event('change', { bubbles: true }));
            }
            return true;
          `
          );
        }
        await new Promise((r) => setTimeout(r, 40));

        const outVal = await evalJson(
          call,
          tab.sessionId,
          `return (document.getElementById(${JSON.stringify(tc.outId)})?.textContent || '').trim();`
        );
        if (!tc.check(outVal)) {
          throw new Error(`Unexpected output on ${tc.route} (#${tc.outId}): "${outVal}"`);
        }

        // Empty / zero / bad input test
        const edgeChecks = [];
        if (tc.edgeAction) {
          await evalJson(call, tab.sessionId, tc.edgeAction());
          const edgeVal = await evalJson(
            call,
            tab.sessionId,
            `return (document.getElementById(${JSON.stringify(tc.outId)})?.textContent || '').trim();`
          );
          if (/\bNaN\b|\bInfinity\b|^\s*undefined\s*$/i.test(edgeVal)) {
            throw new Error(`Invalid NaN/Infinity/undefined on ${tc.route} edge action: "${edgeVal}"`);
          }
          edgeChecks.push({ kind: 'edgeAction', value: edgeVal });
        } else {
          // Test configured edgeInput plus explicit empty/zero/invalid probes on primary input
          const primaryKey = Object.keys(tc.inputs || {})[0];
          const probeBatches = [];
          if (tc.edgeInput) probeBatches.push({ kind: 'edge', map: tc.edgeInput });
          if (primaryKey) {
            const inputType = await evalJson(
              call,
              tab.sessionId,
              `const el = document.getElementById(${JSON.stringify(primaryKey)}); return el ? (el.tagName === 'SELECT' ? 'select' : (el.type || 'text')) : '';`
            );
            if (inputType && inputType !== 'select' && inputType !== 'date') {
              probeBatches.push({ kind: 'empty', map: { [primaryKey]: '' } });
              probeBatches.push({ kind: 'zero', map: { [primaryKey]: '0' } });
              if (inputType === 'text') {
                probeBatches.push({ kind: 'invalid', map: { [primaryKey]: 'not-a-number' } });
              }
            }
          }
          for (const batch of probeBatches) {
            await evalJson(
              call,
              tab.sessionId,
              `
              const entries = ${JSON.stringify(Object.entries(batch.map))};
              for (const [id, val] of entries) {
                const el = document.getElementById(id);
                if (el) {
                  el.value = val;
                  el.dispatchEvent(new Event('input', { bubbles: true }));
                  el.dispatchEvent(new Event('change', { bubbles: true }));
                }
              }
              return true;
            `
            );
            const edgeVal = await evalJson(
              call,
              tab.sessionId,
              `return (document.getElementById(${JSON.stringify(tc.outId)})?.textContent || '').trim();`
            );
            if (/\bNaN\b|\bInfinity\b|^\s*undefined\s*$/i.test(edgeVal)) {
              throw new Error(`Invalid NaN/Infinity/undefined on ${tc.route} (${batch.kind} input): "${edgeVal}"`);
            }
            if (batch.kind === 'edge' && ['res-bf-val','res-ov-date','res-period-next-date'].includes(tc.outId) && edgeVal !== '—') {
              throw new Error('Previous result persisted after required input was cleared: ' + tc.route);
            }
            edgeChecks.push({ kind: batch.kind, value: edgeVal });
          }
        }
        if (tab.localErrors.length > 0) {
          throw new Error(`Uncaught JS exceptions on ${tc.route}: ${tab.localErrors.join('; ')}`);
        }
        recordPass(`calc:${tc.route}`, { output: outVal, edgeChecks });
      } catch (err) {
        recordFail(`calc:${tc.route}`, err);
      }
    }
    await tab.close();

    // PART B: Same-category navigation, Cross-category navigation, Back/Forward, Mobile 375px
    const navTab = await setupTab(375, 812);
    try {
      await call('Page.navigate', { url: `${base}/math/percentage-calculator` }, navTab.sessionId);
      await waitForExpr(call, navTab.sessionId, 'window.__omniAppReady && document.getElementById("view-math")?.dataset?.engineBound === "1"');

      // Mobile overflow + live calc check (15 -> 20 -> 25)
      const mobilePct = await evalJson(call, navTab.sessionId, `
        const p1 = document.getElementById('pct1-p');
        const r1 = document.getElementById('res-pct-1');
        p1.value = '20'; p1.dispatchEvent(new Event('input', { bubbles: true }));
        const v20 = r1.textContent.trim();
        p1.value = '25'; p1.dispatchEvent(new Event('input', { bubbles: true }));
        const v25 = r1.textContent.trim();
        return { v20, v25, overflow: document.documentElement.scrollWidth > window.innerWidth + 2 };
      `);
      if (mobilePct.v20 !== '56' || mobilePct.v25 !== '70' || mobilePct.overflow) {
        throw new Error(`Mobile 375px percentage check failed: ${JSON.stringify(mobilePct)}`);
      }
      recordPass('mobile:375px-percentage', mobilePct);

      // Same-category navigation: Math Suite -> Slope
      await evalJson(call, navTab.sessionId, `document.querySelector('#math-detail-view a.back-btn').click(); return true;`);
      await waitForExpr(call, navTab.sessionId, 'Boolean(document.getElementById("math-catalog-view")) && document.getElementById("math-catalog-view").style.display !== "none" && Boolean(document.querySelector("#math-catalog-view [data-calc-id=\\"sec-slope-calc\\"]"))');
      await evalJson(call, navTab.sessionId, `document.querySelector('#math-catalog-view [data-calc-id="sec-slope-calc"]').click(); return true;`);
      await waitForExpr(call, navTab.sessionId, 'location.pathname === "/math/slope-calculator" && document.getElementById("sec-slope-calc")?.style?.display === "block"');
      recordPass('nav:same-category', 'percentage -> /math -> slope');

      // Back x2 to percentage -> Forward to slope
      await evalJson(call, navTab.sessionId, `history.back(); return true;`);
      await waitForExpr(call, navTab.sessionId, 'location.pathname === "/math"');
      await evalJson(call, navTab.sessionId, `history.back(); return true;`);
      await waitForExpr(call, navTab.sessionId, 'location.pathname === "/math/percentage-calculator" && document.getElementById("sec-pct-calc")?.style?.display === "block"');
      await evalJson(call, navTab.sessionId, `history.go(2); return true;`);
      await waitForExpr(call, navTab.sessionId, 'location.pathname === "/math/slope-calculator"');
      recordPass('nav:back-forward', 'history back & go(2) preserved');

      // Cross-category navigation: click All Directory -> Finance Loan EMI
      await evalJson(call, navTab.sessionId, `window.openZenithCalc('financial', 'sec-general-loan-calc'); return true;`);
      await waitForExpr(call, navTab.sessionId, 'location.pathname === "/financial/loan-calculator" && document.getElementById("view-financial")?.dataset?.engineBound === "1" && document.getElementById("gen-loan-amount")');
      const crossEmi = await evalJson(call, navTab.sessionId, `
        const a = document.getElementById('gen-loan-amount');
        const r = document.getElementById('gen-loan-rate');
        const y = document.getElementById('gen-loan-years');
        a.value = '100000'; r.value = '12'; y.value = '1';
        a.dispatchEvent(new Event('input', { bubbles: true }));
        return document.getElementById('res-gen-loan-emi')?.textContent?.trim();
      `);
      if (!/[₹$]8,884\.88/.test(crossEmi || '')) {
        throw new Error(`Cross-category Loan EMI check failed: ${crossEmi}`);
      }
      recordPass('nav:cross-category', `slope -> loan (${crossEmi})`);
    } catch (err) {
      recordFail('nav:flow', err);
    }
    await navTab.close();

    // PART C: Scientific History drawer & Reset + PDF Download pipeline test
    const utilTab = await setupTab(1280, 800);
    try {
      // 1. Scientific history & clear
      await call('Page.navigate', { url: `${base}/scientific` }, utilTab.sessionId);
      await waitForExpr(call, utilTab.sessionId, 'window.__omniAppReady && window.stdCalc');
      const hist = await evalJson(call, utilTab.sessionId, `
        document.getElementById('clear-history-btn')?.click();
        document.querySelector('[data-action="clear"]')?.click();
        document.querySelector('[data-action="number"][data-val="4"]')?.click();
        document.querySelector('[data-action="operator"][data-val="×"]')?.click();
        document.querySelector('[data-action="number"][data-val="5"]')?.click();
        document.querySelector('[data-action="equals"]')?.click();
        const afterEq = document.getElementById('calc-current-input')?.textContent?.trim();
        const countAfter = document.querySelectorAll('#history-list .history-item').length;
        document.getElementById('clear-history-btn')?.click();
        const countCleared = document.querySelectorAll('#history-list .history-item').length;
        document.querySelector('[data-action="clear"]')?.click();
        const resetScreen = document.getElementById('calc-current-input')?.textContent?.trim();
        return { afterEq, countAfter, countCleared, resetScreen };
      `);
      if (hist.afterEq !== '20' || hist.countAfter < 1 || hist.countCleared !== 0 || hist.resetScreen !== '0') {
        throw new Error(`History/Reset check failed: ${JSON.stringify(hist)}`);
      }
      recordPass('scientific:history-and-reset', hist);

      // 2. Real PDF Download pipeline check on /financial/loan-calculator via CDP download capture
      const dlDir = fs.mkdtempSync(path.join(os.tmpdir(), 'numzyra-pdf-dl-'));
      try {
        await call('Browser.setDownloadBehavior', {
          behavior: 'allow',
          downloadPath: dlDir,
          eventsEnabled: false,
        });
        await call('Page.navigate', { url: `${base}/financial/loan-calculator` }, utilTab.sessionId);
        await waitForExpr(call, utilTab.sessionId, 'window.__omniAppReady && window.CalcPdfReport');
        await call('Runtime.evaluate', {
          expression: `(async () => {
            await window.CalcPdfReport.downloadCurrentPdf();
          })()`,
          awaitPromise: true,
        }, utilTab.sessionId);
        const dlStart = Date.now();
        let pdfFile = null;
        while (Date.now() - dlStart < 15000) {
          const files = fs.readdirSync(dlDir).filter((f) => f.toLowerCase().endsWith('.pdf'));
          if (files.length > 0) {
            const full = path.join(dlDir, files[0]);
            const stat = fs.statSync(full);
            if (stat.size > 0) {
              pdfFile = { name: files[0], size: stat.size, path: full };
              break;
            }
          }
          await new Promise((r) => setTimeout(r, 150));
        }
        if (!pdfFile) {
          throw new Error('PDF download pipeline did not produce a downloaded .pdf file');
        }
        const header = fs.readFileSync(pdfFile.path).subarray(0, 5).toString('ascii');
        if (header !== '%PDF-') {
          throw new Error(`Downloaded file ${pdfFile.name} is not a valid PDF (header: ${JSON.stringify(header)})`);
        }
        recordPass('pdf:download-pipeline', { file: pdfFile.name, bytes: pdfFile.size, header });
      } finally {
        try { fs.rmSync(dlDir, { recursive: true, force: true }); } catch (_) {}
      }
    } catch (err) {
      recordFail('util:history-pdf', err);
    }
    await utilTab.close();

    // PART D: Failed Script Download & Retry Recovery
    const errTab = await setupTab(1280, 800, true);
    try {
      blockMathScript = true;
      await call('Page.navigate', { url: `${base}/math/percentage-calculator` }, errTab.sessionId);
      await waitForExpr(call, errTab.sessionId, 'window.__omniAppReady && window.__omniEngineErrors && window.__omniEngineErrors["/js/math-calcs.js"]');
      const failedState = await evalJson(call, errTab.sessionId, `
        return {
          err: window.__omniEngineErrors['/js/math-calcs.js'],
          hasPromise: Boolean(window.__omniScriptPromises['/js/math-calcs.js']),
          engineBound: document.getElementById('view-math')?.dataset?.engineBound || null,
          hasMathCalcs: Boolean(window.MathCalcs)
        };
      `);
      if (!failedState.err || failedState.hasPromise || failedState.engineBound || failedState.hasMathCalcs) {
        throw new Error(`Script error recovery state invalid: ${JSON.stringify(failedState)}`);
      }
      blockMathScript = false;
      await evalJson(call, errTab.sessionId, `window.__ensureCategoryScripts('math'); return true;`);
      await waitForExpr(call, errTab.sessionId, 'window.MathCalcs && document.getElementById("view-math")?.dataset?.engineBound === "1"');
      const recoveredVal = await evalJson(call, errTab.sessionId, `
        const p1 = document.getElementById('pct1-p');
        p1.value = '20';
        p1.dispatchEvent(new Event('input', { bubbles: true }));
        return document.getElementById('res-pct-1').textContent.trim();
      `);
      if (recoveredVal !== '56') {
        throw new Error(`Retry recovery expected 56, got ${recoveredVal}`);
      }
      recordPass('recovery:script-failure-retry', { failedState, recoveredVal });
    } catch (err) {
      recordFail('recovery:script-failure-retry', err);
    }
    await errTab.close();

    console.log(
      JSON.stringify(
        {
          status: failedCount === 0 ? 'PASSED' : 'FAILED',
          totalChecks: passedCount + failedCount,
          passedCount,
          failedCount,
          failures,
        },
        null,
        2
      )
    );
    if (failedCount > 0) process.exitCode = 1;
  } finally {
    try {
      if (ws && ws.readyState === 1 && call) await call('Browser.close').catch(() => {});
    } catch (_) {}
    try { if (ws) ws.close(); } catch (_) {}
    stopChrome();
    server.close();
    if (userDataDir) {
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
    }
  }
}

run().catch((err) => {
  console.error('E2E RUNNER FATAL:', err);
  process.exit(1);
});
