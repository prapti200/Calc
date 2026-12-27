import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const outDir = path.resolve('out');
const redirectsPath = path.join(outDir, '_redirects');
const adsTxtPath = path.join(outDir, 'ads.txt');
const sitemapPath = path.join(outDir, 'sitemap.xml');
const robotsPath = path.join(outDir, 'robots.txt');
const notFoundPath = path.join(outDir, '404.html');

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exitCode = 1;
}

if (!fs.existsSync(outDir) || !fs.existsSync(sitemapPath) || !fs.existsSync(robotsPath) || !fs.existsSync(notFoundPath) || !fs.existsSync(redirectsPath) || !fs.existsSync(adsTxtPath)) {
  console.error('Missing build artifacts in out/. Run `npm run build` first.');
  process.exit(1);
}

const adsTxtContent = fs.readFileSync(adsTxtPath, 'utf8');
if (!adsTxtContent.includes('google.com, pub-9049766896835830, DIRECT, f08c47fec0942fa0')) {
  fail('out/ads.txt is missing expected publisher record pub-9049766896835830');
}

const redirectsRaw = fs.readFileSync(redirectsPath, 'utf8')
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'));

if (redirectsRaw.length > 2000) {
  fail(`Cloudflare Pages static redirect limit exceeded: ${redirectsRaw.length} > 2000`);
}

const redirectMap = new Map();
for (const line of redirectsRaw) {
  const parts = line.split(/\s+/);
  if (parts.length < 3) continue;
  const [from, to, codeStr] = parts;
  if (redirectMap.has(from)) fail(`Duplicate redirect source: ${from}`);
  redirectMap.set(from, { to, code: Number(codeStr) });
}

function resolveStaticFile(urlPath) {
  const clean = urlPath.split('?')[0].split('#')[0];
  if (clean === '/' || clean === '') return path.join(outDir, 'index.html');
  const rel = clean.slice(1);
  const direct = path.join(outDir, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const htmlFile = path.join(outDir, rel + '.html');
  if (fs.existsSync(htmlFile) && fs.statSync(htmlFile).isFile()) return htmlFile;
  const idx = path.join(outDir, rel, 'index.html');
  if (fs.existsSync(idx) && fs.statSync(idx).isFile()) return idx;
  return null;
}

const server = http.createServer((req, res) => {
  const p = (req.url || '/').split('?')[0];
  const filePath = resolveStaticFile(p);
  if (filePath) {
    const ct = filePath.endsWith('.xml') ? 'application/xml' : filePath.endsWith('.txt') ? 'text/plain' : 'text/html; charset=utf-8';
    res.writeHead(200, { 'Content-Type': ct });
    fs.createReadStream(filePath).pipe(res);
    return;
  }
  const redir = redirectMap.get(p.toLowerCase());
  if (redir) {
    res.writeHead(redir.code, { Location: redir.to });
    res.end();
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(notFoundPath).pipe(res);
});

async function run() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  // 1. Check robots.txt
  const robotsTxt = await (await fetch(`${base}/robots.txt`)).text();
  if (!/Allow:\s*\//i.test(robotsTxt) || /Disallow:\s*\/\s*$/im.test(robotsTxt)) {
    fail('robots.txt blocks crawling of /');
  }
  if (!/Sitemap:\s*https:\/\/numzyra\.com\/sitemap\.xml/i.test(robotsTxt)) {
    fail('robots.txt missing canonical sitemap directive');
  }

  // 2. Parse sitemap.xml
  const smXml = await (await fetch(`${base}/sitemap.xml`)).text();
  const smUrls = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const smSet = new Set();
  for (const u of smUrls) {
    if (!u.startsWith('https://numzyra.com')) fail(`Non-apex URL in sitemap: ${u}`);
    if (smSet.has(u)) fail(`Duplicate URL in sitemap: ${u}`);
    smSet.add(u);
  }
  if (smSet.has('https://numzyra.com/math/scientific-calculator')) {
    fail('Deprecated duplicate /math/scientific-calculator is still in sitemap.xml');
  }
  if (!smSet.has('https://numzyra.com/financial/loan-calculator')) {
    fail('Restored /financial/loan-calculator missing from sitemap.xml');
  }

  // 3. Audit every sitemap URL
  const seenTitles = new Map();
  const seenDescs = new Map();
  const checkedInternalLinks = new Set();
  const sizesKB = [];

  for (const fullUrl of smUrls) {
    const u = new URL(fullUrl);
    const resp = await fetch(`${base}${u.pathname}`, { redirect: 'manual' });
    if (resp.status !== 200) {
      fail(`Sitemap URL ${fullUrl} returned status ${resp.status}`);
      continue;
    }
    const html = await resp.text();
    sizesKB.push(Buffer.byteLength(html, 'utf8') / 1024);

    const robotsMeta = [...html.matchAll(/<meta\s+name="robots"\s+content="([^"]+)"/gi)].map((m) => m[1]).join(';');
    if (/noindex/i.test(robotsMeta)) fail(`Public URL ${u.pathname} contains noindex!`);
    if (!/index/i.test(robotsMeta)) fail(`Public URL ${u.pathname} missing index robots directive`);

    const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1];
    const expectedCanon = u.pathname === '/' ? 'https://numzyra.com/' : `https://numzyra.com${u.pathname}`;
    if (canon !== expectedCanon && !(u.pathname === '/' && canon === 'https://numzyra.com')) {
      fail(`Canonical mismatch on ${u.pathname}: got ${canon}`);
    }

    const ogUrl = (html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/i) || [])[1];
    if (ogUrl !== canon) fail(`og:url mismatch on ${u.pathname}: ${ogUrl} !== ${canon}`);

    const title = ((html.match(/<title>([^<]+)<\/title>/i) || [])[1] || '').trim();
    const desc = ((html.match(/<meta\s+name="description"\s+content="([^"]+)"/i) || [])[1] || '').trim();
    if (!title) fail(`Empty <title> on ${u.pathname}`);
    if (!desc) fail(`Empty meta description on ${u.pathname}`);
    if (/dedicated calculation utility|neglecting auxiliary fees|local sales taxes/i.test(html)) {
      fail(`Boilerplate SEO filler detected on ${u.pathname}`);
    }
    if (seenTitles.has(title)) fail(`Duplicate title "${title}" on ${seenTitles.get(title)} & ${u.pathname}`);
    else seenTitles.set(title, u.pathname);
    if (seenDescs.has(desc)) fail(`Duplicate description on ${seenDescs.get(desc)} & ${u.pathname}`);
    else seenDescs.set(desc, u.pathname);

    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) fail(`Expected 1 <h1> on ${u.pathname}, found ${h1Count}`);

    // Unrelated hidden panels check: max 1 calc-panel on calculator routes, 0 on hubs/policy/home
    const panelCount = (html.match(/class="calc-panel\b/g) || []).length;
    const isCategoryOrHubOrPolicy = !u.pathname.slice(1).includes('/') && u.pathname !== '/scientific' && u.pathname !== '/standard-calculator';
    if (isCategoryOrHubOrPolicy && panelCount > 0) {
      fail(`Non-calculator page ${u.pathname} contains ${panelCount} hidden calc-panel(s)`);
    } else if (!isCategoryOrHubOrPolicy && panelCount !== 1) {
      fail(`Calculator page ${u.pathname} should have exactly 1 calc-panel in initial HTML, found ${panelCount}`);
    }

    // AdSense & trust integrity checks on every indexable canonical URL
    if (!html.includes('ca-pub-9049766896835830')) {
      fail(`Missing AdSense publisher ID ca-pub-9049766896835830 on ${u.pathname}`);
    }
    if (!html.includes('name="google-adsense-account"')) {
      fail(`Missing google-adsense-account verification meta on ${u.pathname}`);
    }
    if (/calcstudio\.app|calc-platform\.local|alex@example\.com|City Centre, Nashik/i.test(html)) {
      fail(`Stale legacy template contact/brand placeholder found on ${u.pathname}`);
    }

    // Performance / bloat guardrails: no hidden #legal-modal or eager heavy assets in SSR HTML
    if (html.includes('id="legal-modal"')) fail(`Hidden #legal-modal bloat found on ${u.pathname}`);
    if (/preload"\s+href="\/js\/standard-calc\.js/i.test(html)) fail(`Unnecessary preload of standard-calc.js on ${u.pathname}`);
    if (html.includes('html2pdf.bundle.min.js')) fail(`Eager html2pdf.bundle.min.js found in SSR HTML on ${u.pathname}`);

    // Valid JSON-LD, no duplicate @type per page & visible FAQ alignment
    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    const schemaTypesOnPage = new Set();
    for (const b of ldBlocks) {
      let parsed;
      try {
        parsed = JSON.parse(b[1]);
      } catch (e) {
        fail(`Invalid JSON-LD on ${u.pathname}: ${e.message}`);
        continue;
      }
      const st = parsed['@type'];
      if (st) {
        if (schemaTypesOnPage.has(st)) fail(`Duplicate JSON-LD @type "${st}" on ${u.pathname}`);
        schemaTypesOnPage.add(st);
      }
      const serialized = JSON.stringify(parsed);
      if (/vercel\.app|pages\.dev|localhost/i.test(serialized)) {
        fail(`Non-production domain in JSON-LD on ${u.pathname}`);
      }
      if (parsed['@type'] === 'FAQPage' && Array.isArray(parsed.mainEntity)) {
        const htmlDecoded = html.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
        for (const qItem of parsed.mainEntity) {
          const qText = (qItem?.name || '').trim();
          if (qText && !htmlDecoded.includes(qText)) {
            fail(`FAQ schema question missing from visible HTML on ${u.pathname}: "${qItem.name}"`);
          }
        }
      }
    }

    // Crawl all internal hrefs AND local assets on this page
    for (const am of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const target = am[1];
      if (target.startsWith('/_next/')) {
        const diskPath = path.join(outDir, decodeURIComponent(target.slice(1)));
        if (!fs.existsSync(diskPath)) fail(`Missing Next bundle asset ${target} referenced on ${u.pathname}`);
        continue;
      }
      if (checkedInternalLinks.has(target)) continue;
      checkedInternalLinks.add(target);
      const tStatic = resolveStaticFile(target);
      if (!tStatic) {
        fail(`Internal URL/asset ${target} (referenced on ${u.pathname}) missing from out/ (or non-canonical alias)`);
      }
    }
  }

  // 4. Verify 404 keeps valid noindex and serves ZERO AdSense tags
  const r404 = await fetch(`${base}/nonexistent-route-check-404`, { redirect: 'manual' });
  const h404 = await r404.text();
  if (r404.status !== 404 || !/content="[^"]*noindex/i.test(h404)) {
    fail('404 page does not return status 404 with noindex');
  }
  if (/adsbygoogle\.js|ca-pub-/i.test(h404)) {
    fail('404 page must not include AdSense ad script tags');
  }

  // 5. Verify all single-hop redirects in _redirects (no static file shadow + target exists in out/)
  for (const [from, info] of redirectMap.entries()) {
    if (resolveStaticFile(from)) {
      fail(`Redirect rule ${from} -> ${info.to} is shadowed by an existing static file in out/!`);
      continue;
    }
    if (info.code !== 301 || !resolveStaticFile(info.to)) {
      fail(`Redirect rule ${from} -> ${info.to} (${info.code}) has non-301 status or missing 200 target`);
    }
  }

  // HTTP spot checks for key legacy redirects + restored loan route + merged scientific route
  for (const [legacy, expectedTo] of [
    ['/finance', '/financial'],
    ['/health-fitness', '/fitness'],
    ['/math-solvers', '/math'],
    ['/daily-utilities', '/other'],
    ['/about-us', '/about'],
    ['/terms-of-service', '/terms'],
    ['/factor-calculator', '/math/factor-calculator'],
    ['/math/scientific-calculator', '/scientific'],
    ['/financial/heloc', '/financial/heloc-calculator'],
    ['/financial/inflation', '/financial/inflation-calculator'],
    ['/body-fat', '/fitness/body-fat-calculator'],
  ]) {
    const r = await fetch(`${base}${legacy}`, { redirect: 'manual' });
    if (r.status !== 301 || r.headers.get('location') !== expectedTo) {
      fail(`HTTP redirect ${legacy} expected 301 -> ${expectedTo}, got ${r.status} -> ${r.headers.get('location')}`);
    }
  }

  const loanResp = await fetch(`${base}/financial/loan-calculator`, { redirect: 'manual' });
  if (loanResp.status !== 200) fail(`/financial/loan-calculator returned ${loanResp.status}`);

  // 6. Verify every homepage pawora-calc-card & compact-calc-link data-calc-id matches its canonical href
  const { CALC_REGISTRY, getCanonicalPathForCalc } = await import('../lib/registry.js');
  const idToCanonical = new Map([['sec-sci-calc', '/scientific']]);
  for (const item of CALC_REGISTRY) {
    idToCanonical.set(item.id, getCanonicalPathForCalc(item));
  }
  const homeHtml = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
  let cardParityChecked = 0;
  for (const chunk of homeHtml.split(/class="zenith-card pawora-calc-card/).slice(1)) {
    const seg = chunk.slice(0, 1500);
    const id = (seg.match(/data-calc-id="([^"]+)"/) || [])[1];
    const href = (seg.match(/<a\s+href="([^"]+)"/) || [])[1];
    const expected = idToCanonical.get(id);
    if (id && href && expected) {
      cardParityChecked++;
      if (href !== expected) {
        fail(`Homepage card href mismatch for ${id}: got ${href}, expected ${expected}`);
      }
    }
  }
  for (const m of homeHtml.matchAll(/<a\s+class="compact-calc-link"\s+href="([^"]+)"\s+data-calc-id="([^"]+)"/g)) {
    const [, href, id] = m;
    const expected = idToCanonical.get(id);
    if (expected) {
      cardParityChecked++;
      if (href !== expected) {
        fail(`Compact link href mismatch for ${id}: got ${href}, expected ${expected}`);
      }
    }
  }

  server.close();
  const avgKB = Math.round(sizesKB.reduce((a, b) => a + b, 0) / sizesKB.length);
  const maxKB = Math.round(Math.max(...sizesKB));
  console.log(JSON.stringify({
    status: process.exitCode ? 'FAILED' : 'PASSED',
    sitemapUrls: smUrls.length,
    avgHtmlKB: avgKB,
    maxHtmlKB: maxKB,
    internalLinksChecked: checkedInternalLinks.size,
    cardParityChecked,
    singleHopRedirectsVerified: redirectMap.size
  }, null, 2));
}

run().catch((e) => {
  console.error(e);
  server.close();
  process.exit(1);
});
