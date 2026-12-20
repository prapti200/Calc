import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const indexPath = path.join(root, 'index.html');
const partialsDir = path.join(root, 'public', 'partials');

const html = fs.readFileSync(indexPath, 'utf8');
const bodyStart = html.indexOf('<body>') + '<body>'.length;
const scriptsStart = html.indexOf('<!-- Scripts -->');
if (bodyStart < 6 || scriptsStart === -1) {
  throw new Error('Could not locate <body> or <!-- Scripts --> in index.html');
}

const body = html.slice(bodyStart, scriptsStart);
const mainStart = body.indexOf('<main');
const mainOpenEnd = body.indexOf('>', mainStart) + 1;
const mainCloseStart = body.lastIndexOf('</main>');
if (mainStart === -1 || mainOpenEnd === 0 || mainCloseStart === -1) {
  throw new Error('Could not locate <main> boundaries in index.html');
}

const mainInner = body.slice(mainOpenEnd, mainCloseStart);

const boundaries = [
  { key: 'view-zenith-hub', marker: '<section class="view-section active" id="view-zenith-hub">' },
  { key: 'view-standard', marker: '<section class="view-section" id="view-standard">' },
  { key: 'view-financial', marker: '<section class="view-section" id="view-financial">' },
  { key: 'view-fitness', marker: '<section class="view-section" id="view-fitness">' },
  { key: 'view-math', marker: '<section class="view-section" id="view-math">' },
  { key: 'view-other', marker: '<section class="view-section" id="view-other">' },
  { key: 'view-pages', marker: '<section class="view-section page-view-section" id="view-page-about">' }
];

const offsets = boundaries.map((b) => {
  const idx = mainInner.indexOf(b.marker);
  if (idx === -1) throw new Error(`Missing marker in index.html: ${b.marker}`);
  return { ...b, idx };
});

fs.mkdirSync(partialsDir, { recursive: true });
for (const f of fs.readdirSync(partialsDir)) {
  if (f.endsWith('.html')) fs.unlinkSync(path.join(partialsDir, f));
}

for (let i = 0; i < offsets.length; i++) {
  const cur = offsets[i];
  const nextIdx = i + 1 < offsets.length ? offsets[i + 1].idx : mainInner.length;
  let chunk = mainInner.slice(cur.idx, nextIdx).trim();
  if (cur.key === 'view-zenith-hub') {
    chunk = chunk.replace('<section class="view-section active" id="view-zenith-hub">', '<section class="view-section" id="view-zenith-hub">');
  }
  fs.writeFileSync(path.join(partialsDir, `${cur.key}.txt`), chunk, 'utf8');
}

console.log(`Generated ${offsets.length} static partials in public/partials/`);

// Sync CALC_SEO_CATALOG from lib/seo-catalog.ts into public/js/seo-guide.js & js/seo-guide.js
const seoCatalogPath = path.join(root, 'lib', 'seo-catalog.ts');
const seoGuidePubPath = path.join(root, 'public', 'js', 'seo-guide.js');
const seoGuideRootPath = path.join(root, 'js', 'seo-guide.js');

if (fs.existsSync(seoCatalogPath) && fs.existsSync(seoGuidePubPath)) {
  const tsSrc = fs.readFileSync(seoCatalogPath, 'utf8');
  const jsOut = ts.transpileModule(tsSrc, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const mod = { exports: {} };
  new Function('exports', 'module', jsOut)(mod.exports, mod);
  const catalogJson = JSON.stringify(mod.exports.CALC_SEO_CATALOG || {});

  const startMarker = '/* <SEO_CATALOG_START> */';
  const endMarker = '/* <SEO_CATALOG_END> */';
  let guideSrc = fs.readFileSync(seoGuidePubPath, 'utf8');
  const sIdx = guideSrc.indexOf(startMarker);
  const eIdx = guideSrc.indexOf(endMarker);
  if (sIdx !== -1 && eIdx !== -1 && eIdx > sIdx) {
    const replacement = `${startMarker}\n  const CALC_SEO_RUNTIME = ${catalogJson};\n  ${endMarker}`;
    guideSrc = guideSrc.slice(0, sIdx) + replacement + guideSrc.slice(eIdx + endMarker.length);
  }

  const factorGuidePath = path.join(root, 'lib', 'factor-guide.js');
  if (fs.existsSync(factorGuidePath)) {
    const fgSrc = fs.readFileSync(factorGuidePath, 'utf8');
    const fgJs = ts.transpileModule(fgSrc, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
    const fgMod = { exports: {} };
    new Function('exports', 'module', fgJs)(fgMod.exports, fgMod);
    const fgHtml = fgMod.exports.getFactorGuideHtml ? fgMod.exports.getFactorGuideHtml() : '';
    const fStart = '/* <FACTOR_GUIDE_START> */';
    const fEnd = '/* <FACTOR_GUIDE_END> */';
    const fsIdx = guideSrc.indexOf(fStart);
    const feIdx = guideSrc.indexOf(fEnd);
    if (fsIdx !== -1 && feIdx !== -1 && feIdx > fsIdx && fgHtml) {
      const fgRep = `${fStart}\n      const factorGuideInner = ${JSON.stringify(fgHtml)};\n      ${fEnd}`;
      guideSrc = guideSrc.slice(0, fsIdx) + fgRep + guideSrc.slice(feIdx + fEnd.length);
    }
  }

  const pctGuidePath = path.join(root, 'lib', 'percentage-guide.ts');
  if (fs.existsSync(pctGuidePath)) {
    const pgSrc = fs.readFileSync(pctGuidePath, 'utf8');
    const pgJs = ts.transpileModule(pgSrc, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
    const pgMod = { exports: {} };
    new Function('exports', 'module', pgJs)(pgMod.exports, pgMod);
    const pgHtml = pgMod.exports.getPercentageGuideHtml ? pgMod.exports.getPercentageGuideHtml() : '';
    const pStart = '/* <PCT_GUIDE_START> */';
    const pEnd = '/* <PCT_GUIDE_END> */';
    const psIdx = guideSrc.indexOf(pStart);
    const peIdx = guideSrc.indexOf(pEnd);
    if (psIdx !== -1 && peIdx !== -1 && peIdx > psIdx && pgHtml) {
      const pgRep = `${pStart}\n      const pctGuideInner = ${JSON.stringify(pgHtml)};\n      ${pEnd}`;
      guideSrc = guideSrc.slice(0, psIdx) + pgRep + guideSrc.slice(peIdx + pEnd.length);
    }
  }

  fs.writeFileSync(seoGuidePubPath, guideSrc, 'utf8');
  fs.writeFileSync(seoGuideRootPath, guideSrc, 'utf8');
  console.log(`Synced ${Object.keys(mod.exports.CALC_SEO_CATALOG || {}).length} SEO entries to public/js/seo-guide.js & js/seo-guide.js`);
}
