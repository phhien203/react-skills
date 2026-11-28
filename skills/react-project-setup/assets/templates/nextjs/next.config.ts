import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
  // Static shell + streamed dynamic holes; caching is explicit via 'use cache'.
  cacheComponents: true,
  reactCompiler: true,
}

export default nextConfig
