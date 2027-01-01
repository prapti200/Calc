import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('out');
const errorFiles = ['404.html', '_not-found.html', '404.txt', '_not-found.txt'];

for (const name of errorFiles) {
  const filePath = path.join(outDir, name);
  if (!fs.existsSync(filePath)) continue;
  let html = fs.readFileSync(filePath, 'utf8');
  html = html.replace(/<script\b[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>/gi, '');
  html = html.replace(/<link\b[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*\/?>/gi, '');
  html = html.replace(/<meta\s+name="google-adsense-account"[^>]*\/?>/gi, '');

  // Strip serialized Next.js RSC children for AdSense script & verification meta on 404 artifacts
  html = html.replace(
    /,?\[\\"\$\\"\s*,\\"script\\"\s*,[^\]\[]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^\]]*\]/gi,
    ''
  );
  html = html.replace(
    /,?\[\\"\$\\"\s*,\\"meta\\"\s*,\\"\d+\\"\s*,\{\\"name\\":\\"google-adsense-account\\",\\"content\\":\\"ca-pub-[^"]+\\"\}\]/gi,
    ''
  );
  // Clean accidental leading comma inside children arrays if first item matched
  html = html.replace(/children\\":\[,/g, 'children\\":[');

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Postbuild AdSense Guard: ensured no AdSense tags or RSC entries on ${name}`);
}
