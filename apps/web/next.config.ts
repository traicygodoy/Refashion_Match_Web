import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@refashion/shared'],

  images: {
    remotePatterns: [
      // MinIO — desenvolvimento
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '9000',
        pathname: '/refashion-dev/**',
      },
      // Cloudflare R2 — produção (ajuste o hostname conforme seu domínio)
      // {
      //   protocol: 'https',
      //   hostname: 'assets.refashionmatch.com.br',
      //   pathname: '/**',
      // },
    ],
  },

};

export default nextConfig;
