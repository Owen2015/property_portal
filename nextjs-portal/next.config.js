/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/python/:path*',
        destination: 'http://python-backend:8001/:path*',
      },
      {
        source: '/api/java/:path*',
        destination: 'http://java-backend:8080/:path*',
      },
    ];
  },
};

module.exports = nextConfig;
