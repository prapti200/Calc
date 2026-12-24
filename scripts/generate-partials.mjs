import fs from 'node:fs';
import path from 'node:path';
import { getAllLegacyRedirects } from '../lib/registry.js';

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

const legacyRedirects = getAllLegacyRedirects();
const redirectsLines = [
  '# Cloudflare Pages single-hop permanent 301 redirects for consolidated duplicate & legacy routes',
  '# Generated automatically from lib/registry.js during prebuild',
  ...legacyRedirects.map(({ from, to }) => `${from} ${to} 301`),
  '',
];
fs.writeFileSync(path.join(root, 'public', '_redirects'), redirectsLines.join('\n'), 'utf8');
console.log(`Generated ${legacyRedirects.length} single-hop 301 redirects in public/_redirects`);
