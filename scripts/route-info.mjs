// Reuse the exact metadata Next rendered rather than synthesizing it on navigation.
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const dir='out/route-info';
mkdirSync(dir,{recursive:true});
const decode=s=>s.replace(/&(amp|quot|lt|gt|#x27|#39);/g,(_,k)=>({amp:'&',quot:'"',lt:'<',gt:'>','#x27':"'",'#39':"'"}[k]));
for (const [,url] of readFileSync('out/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
 const path=new URL(url).pathname;
 const html=readFileSync('out'+(path==='/'?'/index':path)+'.html','utf8');
 const title=decode(html.match(/<title>([^<]+)<\/title>/)[1]);
 const description=decode(html.match(/<meta name="description" content="([^"]+)"/)[1]);
 const schema=Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),m=>JSON.parse(m[1]));
 assert(title&&description&&/^\/[a-z0-9/-]*$/.test(path));
 writeFileSync(dir+'/'+(path.slice(1).replaceAll('/','_')||'home')+'.json',JSON.stringify({title,description,schema,url}));
}
