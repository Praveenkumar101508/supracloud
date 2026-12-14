import type { NextConfig } from "next";

// The site loads nothing from other domains: no analytics, trackers or embeds.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

// Pages from earlier versions of the site. They were removed; send old links home.
const OLD_PAGES = [
  "/about", "/security", "/terms", "/book", "/contact", "/matchr", "/ira", "/ira-care",
  "/pricing", "/it-services", "/ai-agents", "/internships", "/programs", "/apply",
  "/case-studies", "/success-stories", "/projects", "/portal", "/blog", "/articles",
  "/team", "/demo",
];
const OLD_SECTIONS = [
  "/solutions", "/services", "/talent", "/careers", "/portal", "/blog", "/articles",
  "/insights", "/design-system", "/screenshots",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      ...OLD_PAGES.map((source) => ({ source, destination: "/", permanent: true })),
      ...OLD_SECTIONS.map((s) => ({ source: `${s}/:path*`, destination: "/", permanent: true })),
    ];
  },
};

export default nextConfig;
