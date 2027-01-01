import { withHelp } from '../lib/quick-help.js';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  CALC_REGISTRY,
  getAllLegacyRedirects,
  getCanonicalPathForCalc,
} from '../lib/registry.js';

const root = process.cwd();
const outDir = path.join(root, 'out');
const publicDir = path.join(root, 'public');
const baselinePath = path.join(root, 'config', 'canonical-baseline.json');
const updateBaseline = process.argv.includes('--update-baseline');

const CRITICAL_HISTORICAL_URLS = [
  '/',
  '/financial',
  '/fitness',
  '/math',
  '/other',
  '/scientific',
  '/standard-calculator',
  '/financial/loan-calculator',
  '/financial/bike-emi-calculator',
  '/financial/inflation-calculator',
  '/financial/heloc-calculator',
  '/financial/salary-calculator',
  '/math/percentage-calculator',
  '/math/factor-calculator',
  '/math/slope-calculator',
  '/fitness/body-fat-calculator',
  '/about',
  '/methodology',
  '/privacy-policy',
  '/terms',
  '/contact',
  '/security',
];

const CRITICAL_REDIRECTS = [
  ['/finance', '/financial', 301],
  ['/health-fitness', '/fitness', 301],
  ['/math-solvers', '/math', 301],
  ['/daily-utilities', '/other', 301],
  ['/about-us', '/about', 301],
  ['/terms-of-service', '/terms', 301],
  ['/math/scientific-calculator', '/scientific', 301],
  ['/financial/heloc', '/financial/heloc-calculator', 301],
  ['/financial/inflation', '/financial/inflation-calculator', 301],
  ['/body-fat', '/fitness/body-fat-calculator', 301],
  ['/factor-calculator', '/math/factor-calculator', 301],
];

const errors = [];
const warnings = [];
let checksPassed = 0;

function pass(label) {
  checksPassed++;
  return label;
}

function fail(msg) {
  errors.push(msg);
  console.error(`FAIL: ${msg}`);
}

function warn(msg) {
  warnings.push(msg);
  console.warn(`WARN: ${msg}`);
}

function sha256File(fp) {
  return crypto.createHash('sha256').update(fs.readFileSync(fp)).digest('hex');
}

function sha256TextNormalized(text) {
  const norm = text.replace(/\r\n/g, '\n');
  return crypto.createHash('sha256').update(norm, 'utf8').digest('hex');
}

function listFilesRecursive(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(full, base));
    } else if (entry.isFile()) {
      results.push(path.relative(base, full).replace(/\\/g, '/'));
    }
  }
  return results.sort();
}

function compareDirTrees(labelA, dirA, labelB, dirB) {
  if (!fs.existsSync(dirA)) {
    fail(`Missing directory ${labelA} (${dirA})`);
    return false;
  }
  if (!fs.existsSync(dirB)) {
    fail(`Missing directory ${labelB} (${dirB})`);
    return false;
  }
  const filesA = listFilesRecursive(dirA);
  const filesB = listFilesRecursive(dirB);
  const setA = new Set(filesA);
  const setB = new Set(filesB);
  let ok = true;

  for (const f of filesA) {
    if (!setB.has(f)) {
      fail(`File present in ${labelA} but missing in ${labelB}: ${f}`);
      ok = false;
      continue;
    }
    const hA = sha256File(path.join(dirA, f));
    const hB = sha256File(path.join(dirB, f));
    if (hA !== hB) {
      fail(`File drift detected between ${labelA}/${f} and ${labelB}/${f}`);
      ok = false;
    }
  }
  for (const f of filesB) {
    if (!setA.has(f)) {
      fail(`Stale/extra file present in ${labelB} but missing in ${labelA}: ${f}`);
      ok = false;
    }
  }
  if (ok) pass(`${labelA} === ${labelB} (${filesA.length} files)`);
  return ok;
}

function computeExpectedAssetVersion() {
  const hash = crypto.createHash('sha256');
  const jsDir = path.join(publicDir, 'js');
  const files = fs.readdirSync(jsDir).filter((f) => f.endsWith('.js')).sort();
  for (const f of files) {
    hash.update(f);
    hash.update(fs.readFileSync(path.join(jsDir, f)));
  }
  return `20261225_${hash.digest('hex').slice(0, 8)}`;
}

function resolveStaticHtml(urlPath) {
  const clean = urlPath === '/' ? '' : urlPath.replace(/^\/+/, '');
  const candidates = clean === ''
    ? [path.join(outDir, 'index.html')]
    : [path.join(outDir, `${clean}.html`), path.join(outDir, clean, 'index.html')];
  return candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile()) || null;
}

function extractExpectedPartials() {
  const html = withHelp(fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
  const bodyStart = html.indexOf('<body>') + '<body>'.length;
  const scriptsStart = html.indexOf('<!-- Scripts -->');
  if (bodyStart < 6 || scriptsStart === -1) {
    fail('Could not locate <body> or <!-- Scripts --> in index.html');
    return null;
  }
  const body = html.slice(bodyStart, scriptsStart);
  const mainStart = body.indexOf('<main');
  const mainOpenEnd = body.indexOf('>', mainStart) + 1;
  const mainCloseStart = body.lastIndexOf('</main>');
  if (mainStart === -1 || mainOpenEnd === 0 || mainCloseStart === -1) {
    fail('Could not locate <main> boundaries in index.html');
    return null;
  }
  const mainInner = body.slice(mainOpenEnd, mainCloseStart);
  const boundaries = [
    { key: 'view-zenith-hub', marker: '<section class="view-section active" id="view-zenith-hub">' },
    { key: 'view-standard', marker: '<section class="view-section" id="view-standard">' },
    { key: 'view-financial', marker: '<section class="view-section" id="view-financial">' },
    { key: 'view-fitness', marker: '<section class="view-section" id="view-fitness">' },
    { key: 'view-math', marker: '<section class="view-section" id="view-math">' },
    { key: 'view-other', marker: '<section class="view-section" id="view-other">' },
    { key: 'view-pages', marker: '<section class="view-section page-view-section" id="view-page-about">' },
  ];
  const offsets = boundaries.map((b) => {
    const idx = mainInner.indexOf(b.marker);
    if (idx === -1) throw new Error(`Missing marker in index.html: ${b.marker}`);
    return { ...b, idx };
  });
  const map = new Map();
  for (let i = 0; i < offsets.length; i++) {
    const cur = offsets[i];
    const nextIdx = i + 1 < offsets.length ? offsets[i + 1].idx : mainInner.length;
    let chunk = mainInner.slice(cur.idx, nextIdx).trim();
    if (cur.key === 'view-zenith-hub') {
      chunk = chunk.replace(
        '<section class="view-section active" id="view-zenith-hub">',
        '<section class="view-section" id="view-zenith-hub">'
      );
    }
    map.set(`${cur.key}.txt`, chunk);
  }
  return map;
}

if (!fs.existsSync(outDir)) {
  console.error('Missing out/. Run `npm run build` first.');
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 1. Source <-> Public <-> Out Parity & Stale Duplicate Source Guard
// ---------------------------------------------------------------------------
for (const dir of ['js', 'css', 'assets']) {
  compareDirTrees(dir, path.join(root, dir), `public/${dir}`, path.join(publicDir, dir));
  compareDirTrees(`public/${dir}`, path.join(publicDir, dir), `out/${dir}`, path.join(outDir, dir));
}

if (fs.existsSync(path.join(outDir, 'Calc-main'))) {
  fail('Nested stale duplicate directory Calc-main leaked into out/Calc-main!');
} else {
  pass('No stale Calc-main copy in out/');
}

if (fs.existsSync(path.join(root, 'Calc-main'))) {
  warn('Legacy nested Calc-main/ directory still exists in repo root (excluded from out/). Do not copy files from Calc-main/ over root source.');
}

// ---------------------------------------------------------------------------
// 2. Generated Partials & _redirects Freshness Check
// ---------------------------------------------------------------------------
const expectedPartials = extractExpectedPartials();
if (expectedPartials) {
  const partialsDir = path.join(publicDir, 'partials');
  let partialsOk = true;
  const actualPartialFiles = listFilesRecursive(partialsDir);
  for (const [name, expectedContent] of expectedPartials.entries()) {
    const diskPath = path.join(partialsDir, name);
    if (!fs.existsSync(diskPath)) {
      fail(`Missing generated partial public/partials/${name}`);
      partialsOk = false;
      continue;
    }
    const actualHash = sha256TextNormalized(fs.readFileSync(diskPath, 'utf8'));
    const expectedHash = sha256TextNormalized(expectedContent);
    if (actualHash !== expectedHash) {
      fail(`Generated partial out of sync with index.html: public/partials/${name}`);
      partialsOk = false;
    }
  }
  for (const extra of actualPartialFiles) {
    if (!expectedPartials.has(extra)) {
      fail(`Stale unexpected file in public/partials/: ${extra}`);
      partialsOk = false;
    }
  }
  if (partialsOk) pass(`Generated partials match index.html (${expectedPartials.size} files)`);
}

const expectedRedirectsArr = getAllLegacyRedirects();
const expectedRedirectsContent = [
  '# Cloudflare Pages single-hop permanent 301 redirects for consolidated duplicate & legacy routes',
  '# Generated automatically from lib/registry.js during prebuild',
  ...expectedRedirectsArr.map(({ from, to }) => `${from} ${to} 301`),
  '',
].join('\n');

const publicRedirectsPath = path.join(publicDir, '_redirects');
const outRedirectsPath = path.join(outDir, '_redirects');
if (!fs.existsSync(publicRedirectsPath) || !fs.existsSync(outRedirectsPath)) {
  fail('Missing public/_redirects or out/_redirects');
} else {
  const expRedirHash = sha256TextNormalized(expectedRedirectsContent);
  const pubRedirHash = sha256TextNormalized(fs.readFileSync(publicRedirectsPath, 'utf8'));
  const outRedirHash = sha256TextNormalized(fs.readFileSync(outRedirectsPath, 'utf8'));
  if (pubRedirHash !== expRedirHash) fail('public/_redirects does not match lib/registry.js');
  else if (outRedirHash !== expRedirHash) fail('out/_redirects does not match public/_redirects');
  else pass(`Generated _redirects matches lib/registry.js (${expectedRedirectsArr.length} rules)`);
}

// ---------------------------------------------------------------------------
// 3. Reproducible Cache Version & Indexing / Canonical / Robots Snapshot
// ---------------------------------------------------------------------------
const expectedAssetVer = computeExpectedAssetVersion();
const sitemapXml = fs.readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
const robotsTxt = fs.readFileSync(path.join(outDir, 'robots.txt'), 'utf8');

if (/Disallow:\s*\/\s*$/im.test(robotsTxt) || !/Allow:\s*\//i.test(robotsTxt)) {
  fail('out/robots.txt blocks crawling of /');
} else if (!/Sitemap:\s*https:\/\/numzyra\.com\/sitemap\.xml/i.test(robotsTxt)) {
  fail('out/robots.txt missing canonical Sitemap directive');
} else {
  pass('robots.txt allows crawling and references canonical sitemap');
}

const canonicalMap = {};
let cacheCheckOk = true;
let robotsMetaOk = true;

for (const fullUrl of sitemapUrls) {
  const u = new URL(fullUrl);
  const fp = resolveStaticHtml(u.pathname);
  if (!fp) {
    fail(`Missing built HTML file for sitemap URL ${fullUrl}`);
    cacheCheckOk = false;
    continue;
  }
  const html = fs.readFileSync(fp, 'utf8');
  const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1] || '';
  canonicalMap[u.pathname] = canon;

  const robotsMeta = [...html.matchAll(/<meta\s+name="robots"\s+content="([^"]+)"/gi)].map((m) => m[1]).join(';');
  if (/noindex/i.test(robotsMeta)) {
    fail(`Accidental noindex detected on indexable route ${u.pathname}`);
    robotsMetaOk = false;
  }

  // Cache-busting consistency check
  const verMatch = html.match(/window\.__OMNI_ASSET_VER__\s*=\s*"([^"]+)"/);
  if (!verMatch || verMatch[1] !== expectedAssetVer) {
    fail(`Cache version mismatch on ${u.pathname}: got ${verMatch ? verMatch[1] : 'MISSING'}, expected ${expectedAssetVer}`);
    cacheCheckOk = false;
  }
  for (const linkMatch of html.matchAll(/href="(\/js\/[^"?]+\?v=([^"]+))"/g)) {
    if (linkMatch[2] !== expectedAssetVer) {
      fail(`Stale JS preload version on ${u.pathname}: ${linkMatch[1]} (expected v=${expectedAssetVer})`);
      cacheCheckOk = false;
    }
  }
}
if (cacheCheckOk) pass(`Cache version ${expectedAssetVer} consistent across all ${sitemapUrls.length} pages`);
if (robotsMetaOk) pass(`No accidental noindex across all ${sitemapUrls.length} sitemap URLs`);

// Parse redirects
const redirectRules = fs.readFileSync(outRedirectsPath, 'utf8')
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => {
    const [from, to, code] = l.split(/\s+/);
    return `${from} ${to} ${code}`;
  })
  .sort();

const redirectLookup = new Map();
for (const line of redirectRules) {
  const [from, to, code] = line.split(' ');
  redirectLookup.set(from, { to, code: Number(code) });
}

// Verify critical historical URLs and redirects
let historicalOk = true;
for (const p of CRITICAL_HISTORICAL_URLS) {
  const fp = resolveStaticHtml(p);
  if (!fp) {
    fail(`Critical historical URL missing from build output: ${p}`);
    historicalOk = false;
  }
}
for (const [from, to, code] of CRITICAL_REDIRECTS) {
  const entry = redirectLookup.get(from);
  if (!entry || entry.to !== to || entry.code !== code) {
    fail(`Critical historical redirect altered/missing: ${from} expected ${code} -> ${to}, got ${entry ? `${entry.code} -> ${entry.to}` : 'MISSING'}`);
    historicalOk = false;
  }
}
if (historicalOk) pass(`Preserved ${CRITICAL_HISTORICAL_URLS.length} critical URLs & ${CRITICAL_REDIRECTS.length} critical redirects`);

// Calculator route list from registry
const calculatorRoutes = CALC_REGISTRY.map((item) => getCanonicalPathForCalc(item)).sort();
const redirectsSha256 = sha256TextNormalized(redirectRules.join('\n') + '\n');

const currentSnapshot = {
  schemaVersion: 1,
  siteOrigin: 'https://numzyra.com',
  sitemapCount: sitemapUrls.length,
  calculatorCount: calculatorRoutes.length,
  redirectCount: redirectRules.length,
  redirectsSha256,
  calculatorRoutes,
  sitemapUrls,
  canonicals: canonicalMap,
  redirects: redirectRules,
};

if (updateBaseline) {
  fs.mkdirSync(path.dirname(baselinePath), { recursive: true });
  fs.writeFileSync(baselinePath, JSON.stringify(currentSnapshot, null, 2) + '\n', 'utf8');
  console.log(`Updated canonical baseline at ${path.relative(root, baselinePath)}`);
  console.log(JSON.stringify({
    sitemapCount: currentSnapshot.sitemapCount,
    calculatorCount: currentSnapshot.calculatorCount,
    redirectCount: currentSnapshot.redirectCount,
    expectedAssetVer,
    redirectsSha256,
  }, null, 2));
  process.exit(errors.length > 0 ? 1 : 0);
}

// ---------------------------------------------------------------------------
// 4. Compare Against Version-Controlled Canonical Baseline
// ---------------------------------------------------------------------------
if (!fs.existsSync(baselinePath)) {
  fail(`Missing version-controlled canonical baseline: ${path.relative(root, baselinePath)}. Run \`npm run baseline:update\` only after manual review.`);
} else {
  const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
  const baseCalcs = new Set(baseline.calculatorRoutes || []);
  const curCalcs = new Set(calculatorRoutes);
  const baseSitemap = new Set(baseline.sitemapUrls || []);
  const curSitemap = new Set(sitemapUrls);
  const baseRedirs = new Set(baseline.redirects || []);
  const curRedirs = new Set(redirectRules);

  let baselineOk = true;
  for (const r of baseCalcs) {
    if (!curCalcs.has(r)) {
      fail(`BASELINE REGRESSION: Removed calculator route requires explicit review: ${r}`);
      baselineOk = false;
    }
  }
  for (const r of curCalcs) {
    if (!baseCalcs.has(r)) {
      fail(`BASELINE CHANGE: New calculator route requires explicit baseline review: ${r}`);
      baselineOk = false;
    }
  }
  for (const u of baseSitemap) {
    if (!curSitemap.has(u)) {
      fail(`BASELINE REGRESSION: Sitemap URL lost (requires explicit review): ${u}`);
      baselineOk = false;
    }
  }
  for (const u of curSitemap) {
    if (!baseSitemap.has(u)) {
      fail(`BASELINE CHANGE: New sitemap URL requires explicit baseline review: ${u}`);
      baselineOk = false;
    }
  }
  for (const [routePath, baseCanon] of Object.entries(baseline.canonicals || {})) {
    const curCanon = canonicalMap[routePath];
    if (curCanon !== baseCanon) {
      fail(`BASELINE REGRESSION: Canonical URL changed on ${routePath}: "${baseCanon}" -> "${curCanon}"`);
      baselineOk = false;
    }
  }
  for (const redir of baseRedirs) {
    if (!curRedirs.has(redir)) {
      fail(`BASELINE REGRESSION: Redirect removed or modified (requires explicit review): ${redir}`);
      baselineOk = false;
    }
  }
  for (const redir of curRedirs) {
    if (!baseRedirs.has(redir)) {
      fail(`BASELINE CHANGE: New redirect requires explicit review: ${redir}`);
      baselineOk = false;
    }
  }
  if (baseline.redirectsSha256 && baseline.redirectsSha256 !== redirectsSha256) {
    fail(`BASELINE REGRESSION: Redirect set SHA-256 changed (${baseline.redirectsSha256} -> ${redirectsSha256})`);
    baselineOk = false;
  }
  if (baselineOk) {
    pass(`Exact match with canonical baseline (${baseline.sitemapCount} sitemap URLs, ${baseline.calculatorCount} calculators, ${baseline.redirectCount} redirects)`);
  }
}

console.log(JSON.stringify({
  scope: 'LOCAL_BUILD_AND_BASELINE_SAFEGUARDS',
  status: errors.length === 0 ? 'PASSED' : 'FAILED',
  checksPassed,
  errorCount: errors.length,
  warningCount: warnings.length,
  expectedAssetVer,
  sitemapCount: currentSnapshot.sitemapCount,
  calculatorCount: currentSnapshot.calculatorCount,
  redirectCount: currentSnapshot.redirectCount,
}, null, 2));

if (errors.length > 0) process.exit(1);
