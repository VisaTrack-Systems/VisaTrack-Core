import path from "path";
import type { NextConfig } from "next";

import { buildContentSecurityPolicy } from "./lib/securityHeaders";

const apiOrigin = new URL(
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"
).origin;
const storageOrigin = process.env.NEXT_PUBLIC_STORAGE_ORIGIN
  ? new URL(process.env.NEXT_PUBLIC_STORAGE_ORIGIN).origin
  : "";
const contentSecurityPolicy = buildContentSecurityPolicy({
  apiOrigin,
  storageOrigin,
  development: process.env.NODE_ENV === "development",
});

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), display-capture=(self)",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const privatePageHeaders = [
  ...securityHeaders,
  { key: "Cache-Control", value: "no-store, max-age=0" },
  { key: "Pragma", value: "no-cache" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Serve the API from this site's origin so the refresh cookie is first-party (see lib/api.ts).
  async rewrites() {
    if (process.env.NEXT_PUBLIC_API_PROXY !== "true") {
      return [];
    }
    return [
      {
        source: "/api/v1/:path*",
        destination: `${apiOrigin}/api/v1/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/",
        headers: privatePageHeaders,
      },
      {
        source: "/invite",
        headers: privatePageHeaders,
      },
    ];
  },
};

export default nextConfig;
