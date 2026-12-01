import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Génère .next/standalone (server.js + dépendances minimales) pour l'image Docker.
  output: "standalone",
  // Même raison que turbopack.root : le dossier parent contient un autre package-lock.json.
  outputFileTracingRoot: path.resolve(__dirname),
  turbopack: {
    // Le dossier parent contient un autre package-lock.json : on fixe la racine du projet.
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
