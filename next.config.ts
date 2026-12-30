import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    maximumRedirects: 3,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'github.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.discordapp.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.scdn.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.discordapp.net',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/discord',
        destination: 'https://discord.com/users/673849208154882078',
        permanent: true,
      },
      {
        source: '/spotify',
        destination:
          'https://open.spotify.com/user/31qumprympw55vvhea4gwud5htwa?si=_Cy8oIHpSleUar29fGUCEw',
        permanent: true,
      },
      {
        source: '/github',
        destination: 'https://github.com/bahozzk',
        permanent: true,
      },
      {
        source: '/instagram',
        destination: 'https://instagram.com/bahozzx',
        permanent: true,
      },
      {
        source: '/x',
        destination: 'https://x.com/bahozzk',
        permanent: true,
      },
      {
        source: '/ivymc',
        destination: 'https://ivymc.bahozk.me',
        permanent: false,
      },
      {
        source: '/youtube',
        destination: 'https://www.youtube.com/@BahozK',
        permanent: true,
      },
      {
        source: '/privacy-policy',
        destination: '/pomolofi-privacy-policy',
        permanent: false,
      },
      {
        source: '/voyager-privacy-policy',
        destination: '/voyager/privacy-policy',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
