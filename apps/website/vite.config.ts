import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const config = defineConfig({
  plugins: [
    tailwindcss(),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart({
      prerender: {
        autoStaticPathsDiscovery: true,
        crawlLinks: true,
        enabled: true,
      },
      sitemap: {
        enabled: true,
        host: "https://poockey.site",
      },
      srcDirectory: "src/app",
    }),
    react(),
  ],
  preview: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
  },
});

export default config;
