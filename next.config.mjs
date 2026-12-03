/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mir-s3-cdn-cf.behance.net',
      },
      {
        protocol: 'https',
        hostname: 'www.tiendapp.co',
      },
      {
        protocol: 'https',
        hostname: 'pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev',
      },
      {
        protocol: 'https',
        hostname: 'media.licdn.com',
      },
    ],
  },
  // URLs del sitio anterior: redirección permanente a sus páginas nuevas.
  async redirects() {
    return [
      { source: "/projects", destination: "/trabajo", permanent: true },
      { source: "/projects/:slug", destination: "/trabajo/:slug", permanent: true },
      { source: "/quote", destination: "/cotizar", permanent: true },
      { source: "/quote/:path*", destination: "/cotizar/:path*", permanent: true },
      { source: "/santuario", destination: "/trabajo/santuario", permanent: true },
      { source: "/tiendapp", destination: "/trabajo/tiendapp", permanent: true },
      { source: "/CV/:archivo", destination: "/cv", permanent: true },
      { source: "/tiendapp/:path*", destination: "/trabajo/tiendapp/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(self), geolocation=()',
          },
        ],
      },
      {
        // Long-term immutable cache for hashed static assets (JS/CSS chunks)
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Cache optimized images for 1 hour
        source: '/_next/image',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
