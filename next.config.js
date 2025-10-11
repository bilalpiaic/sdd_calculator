/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Export as a static site
  trailingSlash: true, // Add trailing slashes to URLs
  images: {
    unoptimized: true // Required when exporting to static site
  },
  // Set up path aliasing to match our frontend/src structure
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
  // Set up path aliases
  experimental: {
    externalDir: true // Allow importing from outside of the src dir
  }
}

module.exports = nextConfig