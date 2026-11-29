/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  agentRules: false, // stop `next dev` from generating AGENTS.md
  images: { formats: ["image/avif", "image/webp"] },
  // Single-page site: old URLs (e.g. /me from the previous portfolio) and any unknown
  // page path go home. Paths with a dot (robots.txt, sitemap.xml, images, Resume.pdf),
  // Next internals and the generated OG image are left alone.
  async redirects() {
    return [
      { source: "/me", destination: "/", permanent: true },
      { source: "/:path((?!_next/|opengraph-image)[^.]+)", destination: "/", permanent: false },
    ];
  },
};
