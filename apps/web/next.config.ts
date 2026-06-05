import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@refashion/shared'],

  images: {
    remotePatterns: [
      // MinIO — desenvolvimento local
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '9000',
        pathname: '/refashion-dev/**',
      },
      // Unsplash CDN — imagens de demonstração
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // Cloudflare R2 — produção
      // {
      //   protocol: 'https',
      //   hostname: 'assets.refashionmatch.com.br',
      //   pathname: '/**',
      // },
    ],
  },
};

export default nextConfig;
