import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import wix from "@wix/astro";
import wixHostingAdapter from "@wix/astro-wix-hosting-adapter";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  vite: {
    plugins: [tailwindcss(), tsConfigPaths({ projects: ["./tsconfig.json"] })],
    // TanStack Start requires its own Vite plugin to supply virtual server entry points.
    optimizeDeps: { exclude: ["@tanstack/react-start", "@tanstack/start-server-core"] },
  },
  integrations: [wix(), react()],
  security: { checkOrigin: false },
  adapter: wixHostingAdapter(),
  output: "server",
});
