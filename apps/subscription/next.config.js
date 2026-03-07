/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@livia/ui", "@livia/tokens", "@livia/shared"],
  images: {
    domains: [],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // TODO: Migrate to nonce-based CSP for inline scripts to remove 'unsafe-inline'
              // Currently needed for Next.js 14 app router inline scripts. When migrating to nonces:
              // 1. Set up nonce generation in middleware
              // 2. Pass nonce to app layout via context/props
              // 3. Update script-src to use nonce-<value> instead of 'unsafe-inline'
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https:",
              "connect-src 'self' https://api-adresse.data.gouv.fr",
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
