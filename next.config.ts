if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && !(globalThis as any).localStorage?.getItem) {
  try {
    delete (globalThis as any).localStorage;
  } catch (e) {}
}

import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;

    