import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configure external packages that should not be bundled
  serverExternalPackages: ['pdf-parse', 'pdf2pic'],
  
  // Configure experimental features if needed
  experimental: {
    // Add any experimental features here
  }
};

export default nextConfig;
