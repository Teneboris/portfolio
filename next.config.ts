import type { NextConfig } from "next";

// Produktion: reiner statischer Export nach ./out (wird nach S3 hochgeladen).
// Entwicklung: /api/chat wird an den lokalen Chat-Server weitergeleitet (npm run dev:api),
// weil die Chat-Logik in der AWS Lambda unter backend/ liegt und nicht mehr in Next.js.
const isProd = process.env.NODE_ENV === "production";
const devApi = `http://localhost:${process.env.DEV_API_PORT ?? 8787}`;

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isProd
    ? { output: "export" as const }
    : {
        async rewrites() {
          return [{ source: "/api/chat", destination: `${devApi}/api/chat` }];
        },
      }),
};

export default nextConfig;
