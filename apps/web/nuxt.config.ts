import { resolve } from "path";
import tailwindcss from "@tailwindcss/vite";
import Noir from "./primevue.theme";

// Explicitly load the shared .env from the monorepo root
process.loadEnvFile(resolve(__dirname, "../..", ".env"));

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },
  devServer: {
    port: process.env.WEB_PORT ? Number(process.env.WEB_PORT) : 3001,
  },
	runtimeConfig: {
		public: {
      // NUXT_PUBLIC_API_BASE from .env will override this
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? "http://localhost:3000/api",
		},
	},
  app: {
    head: {
      title: "TEN Project - Turborepo, Elysia, Nuxt",
			link: [{ rel: "icon", type: "image/x-icon", href: "https://cdn.erlankurnia.laness.id/img/logo/light/favicon.ico" }],
    },
  },
  css: ["~/assets/css/main.css"],
  routeRules: {
    "/img/**": { static: true },
    "/files/**": { static: true },
  },
  pages: {
    pattern: ["**/*.vue", "!**/components/**"],
  },
  components: [
    "~/components",
    {
      path: "~/pages",
      pattern: "**/components/**",
      pathPrefix: false,
    },
  ],
  modules: ["@nuxt/eslint", "@nuxt/fonts", "@nuxt/scripts", "@primevue/nuxt-module"],
  primevue: {
    usePrimeVue: true,
    autoImport: true,
    options: {
      theme: {
        preset: Noir,
        options: {
          prefix: "p",
          darkModeSelector: ".my-app-dark",
          cssLayer: {
            name: "primevue",
            order: "theme, base, primevue",
          },
        },
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
    logLevel: "info",
  },
  nitro: {
    preset: "bun",
    output: {
      dir: "dist",
      publicDir: "dist/public",
      serverDir: "dist/server",
    },
  },
});
