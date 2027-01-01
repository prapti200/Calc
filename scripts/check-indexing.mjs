import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read = p => readFileSync(p,'utf8');
const origin='https://numzyra.com';
const paths = new Set();
for(const [,url] of read('out/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)){
 const {pathname}=new URL(url);
 assert.equal(url,origin+pathname);
 assert(!paths.has(pathname),'Duplicate: '+url);
 paths.add(pathname);
 const html=read('out'+(pathname==='/'?'/index':pathname)+'.html');
 const canonicals=html.match(/<link\b[^>]*rel="canonical"[^>]*>/gi)||[];
 assert.equal(canonicals.length,1,url);
 assert.equal(canonicals[0].match(/href="([^"]+)"/)[1].replace(/\/$/,''),url.replace(/\/$/,''),url);
 assert(!/<meta\b(?=[^>]*name="(?:robots|googlebot)")(?=[^>]*noindex)[^>]*>/i.test(html),url);
}
for(const url of JSON.parse(read('config/canonical-baseline.json')).sitemapUrls)assert(paths.has(new URL(url).pathname),url);
const sources=new Set();
for(const rule of read('out/_redirects').split(/\r?\n/)){
 if(!rule.trim()||rule.startsWith('#'))continue;
 const [from,to,status]=rule.trim().split(/\s+/);
 assert(status==='301'&&from.startsWith('/')&&!sources.has(from)&&!paths.has(from)&&paths.has(to),rule);
 sources.add(from);
}
assert(sources.size>0);
console.log(paths.size,'canonical pages;',sources.size,'unique direct redirects');
