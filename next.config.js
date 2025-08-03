/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // This enables `next export`
  trailingSlash: true, // Required for GitHub Pages to resolve routes
  images: {
    unoptimized: true, // Required if you're using <Image /> in Next.js 13+
},
};

module.exports = nextConfig;
