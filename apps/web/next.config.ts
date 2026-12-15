import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "standalone",
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  outputFileTracingRoot: path.join(__dirname, "../.."),
  outputFileTracingIncludes: {
    "/*": ["../../content/**/*"],
    "/[locale]/**/*": ["../../content/**/*"],
    "/api/**/*": ["../../content/**/*"],
    "/rr-en/**/*": ["./rr-content/**/*", "../../content/insights/**/*"],
  },
  async redirects() {
    return [
      // English: the framework now lives on the single Atlas page (phase 2 theme).
      {
        source: "/en/frameworks/enterprise-ai-transformation",
        destination: "/en/apps/atlas",
        permanent: true,
      },
      { source: "/en/apps", destination: "/en/apps/atlas", permanent: false },
      // The AI Transformation Command Center was retired on 15 Dec 2026; Atlas replaces it.
      {
        source: "/:locale(en|ja)/apps/ai-transformation-command-center/:path*",
        destination: "/:locale/apps/atlas",
        permanent: true,
      },
      {
        source: "/apps/ai-transformation-command-center/:path*",
        destination: "https://atlas.rajagobalan.com/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
