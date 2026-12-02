import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  // The social preview route reads its fonts and the portrait off disk at
  // module scope; list them so the deployed function is traced with them.
  outputFileTracingIncludes: {
    "/api/og": ["./fonts/*.ttf", "./app/api/og/portrait.jpg"],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  /**
   * Serve from the apex only.
   *
   * `lib/site.ts` sets the canonical host, and every canonical tag, sitemap
   * entry, RSS link, and og:url is built from it. If www also serves 200 then
   * both hosts answer for every page and the signals split. Vercel's dashboard
   * can do this as a domain-level redirect, which is marginally better because
   * it never reaches the app — this lives here so the rule is version
   * controlled and survives a dashboard change. Having both is harmless.
   */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.nithishkannanm.com" }],
        destination: "https://nithishkannanm.com/:path*",
        permanent: true,
      },
      // The Ring Zero post was first published at this slug describing a PPO
      // policy the code doesn't contain. It was rewritten from the code under
      // a slug that doesn't say "ppo"; old links follow it there.
      {
        source: "/blog/ppo-over-cgroup-v2-memory-tiers",
        destination: "/blog/psi-aware-prewarming",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
