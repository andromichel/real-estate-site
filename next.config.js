/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable Turbopack for now if you're having issues
  // turbopack: {
  //   enabled: false,
  // },
  
  // Or configure Turbopack specifically
  experimental: {
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  
  // Optimize fonts
  optimizeFonts: true,
  
  // Image optimization
  images: {
    domains: ['images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig;