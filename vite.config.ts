import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { projects } from "./src/data/projects.ts";

export default defineConfig({
  base: "/",
  server: { host: "::", port: 8080 },
  css: { transformer: "lightningcss" },
  plugins: [
    tailwindcss(),
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      server: { entry: "server" },
      pages: projects.map(({ slug }) => ({ path: `/portfolio/${slug}` })),
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        filter: ({ path }) => !path.startsWith("/files/"),
      },
    }),
    react(),
  ],
});
