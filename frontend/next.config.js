/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // ✅ this enables static export
  experimental: {
    typedRoutes: true
  }
};

module.exports = nextConfig;
