// Run after npm run build. Check the HTML a crawler receives before JavaScript.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const read = path => readFileSync(join('out', path), 'utf8');
const source = path => read(path === '/' ? 'index.html' : path + '.html').split('<script>self.__next_f')[0];
const paths = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const homepage = source('/');
const cards = [...homepage.matchAll(/<a class="nz-open" href="([^"]+)"/g)].map(m => m[1]);
const titles = new Set();
const descriptions = new Set();
const byPath = new Map();
let tools = 0;

for (const file of ['js/pdf-report.js', 'js/jspdf-4.2.1.umd.min.js', 'fonts/report/DejaVuSans.ttf', 'fonts/report/DejaVuSans-Bold.ttf']) {
  assert.ok(statSync(join('out', file)).size > 0, `Missing PDF resource ${file}`);
}

for (const path of paths) {
  const html = source(path);
  const head = html.split('</head>')[0];
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), `Missing or reused title on ${path}`);
  assert.ok(description && !descriptions.has(description), `Missing or reused description on ${path}`);
  titles.add(title);
  descriptions.add(description);
  byPath.set(path, { title, description });
  assert.equal(new URL(canonical).pathname, path, `Canonical mismatch on ${path}`);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, `Expected a single main heading on ${path}`);
  if (['/financial', '/math', '/fitness', '/other'].includes(path)) {
    const grid = [...html.matchAll(/<a class="feature-big-box nz-topic-card" href="([^"]+)"/g)].map(m => m[1]);
    const list = [...html.matchAll(/<a class="compact-calc-link"[^>]* href="([^"]+)"/g)].map(m => m[1]);
    assert.ok(grid.length && grid.every(link => cards.includes(link)), `Invalid directory on ${path}`);
    assert.deepEqual(list.sort(), grid.sort(), `List and grid differ on ${path}`);
  }
  for (const property of ['og', 'twitter']) {
    for (const [key, value] of Object.entries({ title, description })) {
      assert.ok(head.includes(`"${property}:${key}" content="${value}"`), `Inconsistent ${property}:${key} on ${path}`);
    }
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const schema = JSON.parse(json);
    if (schema['@type'] !== 'SoftwareApplication') continue;
    tools++;
    assert.match(html, /class="(?:calc-nav-action-btn pdf-btn|download-pdf-btn)"[^>]*CalcPdfReport\.(?:openReportModal|downloadCurrentPdf)\(\)/, `Missing report control on ${path}`);
    assert.equal(schema.url, canonical, `Schema URL mismatch on ${path}`);
    assert.ok(cards.includes(path), `Missing homepage link to ${path}`);
    const id = html.match(/data-guide-id="([^"]+)"/)?.[1];
    assert.ok(id, `Missing calculator guide on ${path}`);
    assert.ok(html.includes('class="nz-crumbs"'), `Missing breadcrumbs on ${path}`);
    const instruction = html.match(/<p class="nz-tool-intro">([^<]+)<\/p>/)?.[1];
    assert.ok(instruction && instruction !== description, `Missing form instructions on ${path}`);
    assert.ok(!html.includes('class="btn-copy-url"'), `Duplicate copy action on ${path}`);
    if (id.startsWith('sec-')) {
      assert.ok(html.includes(` id="${id}" style="display:block;`), `The calculator on ${path} starts hidden`);
    }
    if (id === 'box-std-mode' || id === 'box-sci-mode') {
      assert.ok(html.includes(`id="${id}" aria-pressed="true"`), `Wrong selected keypad on ${path}`);
      assert.equal(html.includes('class="nz-keyboard scientific-mode"'), id === 'box-sci-mode');
      assert.equal(html.match(/<button class="key-btn /g)?.length, 35, `Missing keys on ${path}`);
      for (const unit of ['DEG', 'RAD']) assert.ok(html.includes(`data-angle="${unit}"`));
    }
    if (id === 'sec-gpa-calc') {
      for (const scale of [4, 10]) {
        assert.ok(html.includes(`name="gpa-scale" value="${scale}"`), `Missing ${scale}-point GPA scale`);
      }
      assert.ok(html.includes('name="gpa-mode" value="manual"'), 'Missing manual GPA entry');
      assert.ok(html.includes('id="gpa-bars"'), 'Missing course chart');
    }
    const split = id.match(/^sec-(loan|sip|disc)-calc$/)?.[1];
    if (split) {
      assert.ok(html.includes(`id="${split}-breakdown"`), `Missing result breakdown on ${path}`);
    }
  }
}
assert.ok(tools > 0 && tools === cards.length && tools === new Set(cards).size, 'Directory and sitemap tools differ');
for (const { source, destination } of JSON.parse(readFileSync('vercel.json', 'utf8')).redirects) {
  assert.ok(!byPath.has(source) && byPath.has(destination), `Invalid redirect from ${source} to ${destination}`);
}
let aliases = 0;
for (const file of readdirSync('out', { recursive: true })) {
  if (!file.endsWith('.html') || file === '404.html' || file === 'index.html' || byPath.has('/' + file.slice(0, -5))) continue;
  const head = read(file).split('</head>', 1)[0];
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const page = canonical && byPath.get(new URL(canonical).pathname);
  assert.ok(page, `Unknown canonical on alias ${file}`);
  assert.ok(head.includes(`<title>${page.title}</title>`), `Alias title mismatch on ${file}`);
  assert.ok(head.includes(`name="description" content="${page.description}"`), `Alias description mismatch on ${file}`);
  aliases++;
}
console.log(`Verified ${paths.length} canonical pages, ${aliases} aliases and ${tools} calculator links and panels.`);
