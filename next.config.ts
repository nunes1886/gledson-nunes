import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Removemos o transpilePackages e deixamos o Next otimizar sozinho
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;