/** @type {import('next').NextConfig} */
import path from "node:path";
import { fileURLToPath } from "node:url";
const nextConfig = {
  outputFileTracingRoot: path.dirname(fileURLToPath(import.meta.url)),
  // NEXT_DIST_DIR lets a production build run without overwriting a running dev server's .next folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  serverExternalPackages: ["pg"],
  // The SEO panel sends long blog posts and backup files through server actions.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  // Browser code builds the same links as the server, so it needs the optional per-business domains.
  env: {
    DOMAIN_CLOTHING: process.env.DOMAIN_CLOTHING ?? "",
  },
  poweredByHeader: false,
  // The middleware removes trailing slashes itself, in the same hop as its other corrections.
  skipTrailingSlashRedirect: true,
  // Content and email wording moved from the admin panel to automation. Old links still work.
  async redirects() {
    return [
      { source: "/admin/content/:path*", destination: "/automation/content/:path*", permanent: false },
      { source: "/admin/replies", destination: "/automation/replies", permanent: false },
      // No trailing slash anywhere. The middleware does this for pages; these are the addresses it does not see.
      { source: "/:path((?:api|admin|unsubscribe)(?:/[^/]+)*|(?:[^/]+/)*[^/]+\\.(?!(?:html|htm|php|aspx)/)\\w+)/", destination: "/:path", permanent: true },
      // One address for search engines: www goes to the bare domain.
      // Pages are handled by the middleware; this covers the addresses it does not see.
      ...["/:section(api|admin|unsubscribe|_next)/:path*", "/:file(.*\\.(?!(?:html|htm|php|aspx)$)\\w+)"].map((source) => (
        { source, has: [{ type: "host", value: "www.musabclothing.com" }], destination: `https://musabclothing.com${source.replace(/\(.*\)/, "")}`, permanent: true }
      )),
    ];
  },
  // Browsers ask for /favicon.ico on their own; answer with the site icon instead of a 404 page.
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.png" }];
  },
  async headers() {
    return [{ source: "/", headers: [
      // Where AI agents find the plain-text versions (RFC 8288).
      { key: "Link", value: '</llms.txt>; rel="describedby"; type="text/plain", </>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"' },
    ] }, { source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
    ] }];
  },
};
export default nextConfig;
