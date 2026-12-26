/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config, { isServer }) {
    if (isServer) {
      // The resume is rendered in the browser, so PDF.js does not need native canvas.
      config.resolve.alias.canvas = false;
    }

    return config;
  },
};

export default nextConfig;
