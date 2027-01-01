import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

function computeJsAssetVersion() {
  const hash = crypto.createHash('sha256');
  const jsDir = path.join(process.cwd(), 'public', 'js');
  if (fs.existsSync(jsDir)) {
    const files = fs.readdirSync(jsDir).filter((f) => f.endsWith('.js')).sort();
    for (const f of files) {
      hash.update(f);
      hash.update(fs.readFileSync(path.join(jsDir, f)));
    }
  }
  return `20261225_${hash.digest('hex').slice(0, 8)}`;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: false,
  poweredByHeader: false,
  trailingSlash: false,
  env: {
    NEXT_PUBLIC_ASSET_VERSION: computeJsAssetVersion(),
  },
};

export default nextConfig;
