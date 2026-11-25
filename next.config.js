/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
    formats: ['image/avif', 'image/webp'],
  },
  optimizeFonts: false,
  // The wealth platform's public name is MoneyWare One; old links keep working.
  async redirects() {
    return [{ source: '/work/gamma', destination: '/work/moneyware-one', permanent: true }];
  },
};
module.exports = nextConfig;
