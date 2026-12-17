import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/en' },
        // The site's existing English pages have a single segment and no locale prefix.
        {
          source: '/:page((?!en$|ne$|api$)[a-z][a-z0-9_-]*)',
          destination: '/en/:page',
        },
      ],
    };
  },
  async redirects() {
    return [
      { source: '/en/:path*', destination: '/:path*', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
