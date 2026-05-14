import { type DefaultOptions } from '@tanstack/react-query';
import { type NextConfig } from 'next';
import { type NextAuthConfig } from 'next-auth';

export const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

export const queryConfig: DefaultOptions<unknown> = {
  queries: {
    staleTime: 60 * 1000, // 1 minute
    cacheTime: 5 * 60 * 1000, // 5 minutes
  },
};

export const authConfig: NextAuthConfig = {
  providers: [],
  callbacks: {
    authorized: async ({ request }) => {
      return true;
    },
  },
};