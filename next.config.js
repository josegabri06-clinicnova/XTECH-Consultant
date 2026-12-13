/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [{ source: '/tarjeta', destination: '/tarjeta/index.html' }];
  },
};

module.exports = nextConfig;
