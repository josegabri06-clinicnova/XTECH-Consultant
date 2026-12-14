/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/tarjeta', destination: '/tarjeta/index.html' },
      { source: '/tarjeta/florentino', destination: '/tarjeta/florentino/index.html' },
      { source: '/tarjeta/carrilloasesores', destination: '/tarjeta/carrilloasesores/index.html' },
    ];
  },
};

module.exports = nextConfig;
