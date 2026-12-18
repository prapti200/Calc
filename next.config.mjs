import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');
const { redirects } = require('./vercel.json');

/** @returns {import('next').NextConfig} */
export default function nextConfig(phase) {
  // Keep the running dev server's chunks intact when a production build replaces .next.
  const development = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    reactStrictMode: false,
    poweredByHeader: false,
    trailingSlash: false,
    ...(development
      ? { distDir: '.next-dev', redirects: async () => redirects }
      : { output: 'export' }),
  };
}
