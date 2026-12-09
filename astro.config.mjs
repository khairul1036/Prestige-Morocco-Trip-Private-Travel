import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import wix from "@wix/astro";
import wixHostingAdapter from "@wix/astro-wix-hosting-adapter";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

export default defineConfig({
  vite: {
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
        codeSplittingOptions: {
          defaultBehavior: [["component", "errorComponent", "notFoundComponent"]],
        },
        routeTreeFileFooter: [`import type { getRouter } from './router.tsx'
import type { startInstance } from './start.ts'
declare module '@tanstack/react-start' {
  interface Register {
    ssr: true
    router: Awaited<ReturnType<typeof getRouter>>
    config: Awaited<ReturnType<typeof startInstance.getOptions>>
  }
}`],
      }),
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
    ],
    // TanStack Start requires its own Vite plugin to supply virtual server entry points.
    optimizeDeps: { exclude: ["@tanstack/react-start", "@tanstack/start-server-core"] },
  },
  integrations: [wix(), react()],
  security: { checkOrigin: false },
  adapter: wixHostingAdapter(),
  output: "server",
});
