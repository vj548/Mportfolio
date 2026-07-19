/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Mportfolio',
  assetPrefix: '/Mportfolio/',
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
}

module.exports = nextConfig
