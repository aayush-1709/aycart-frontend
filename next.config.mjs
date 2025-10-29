/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*', // Match any request to /api/*
        destination: 'http://localhost:8080/api/:path*', // Rewrite to backend API
      },
    ];
  },
}

export default nextConfig
