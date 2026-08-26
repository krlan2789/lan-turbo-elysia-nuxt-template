import tailwindcss from "@tailwindcss/vite";
import Noir from "./primevue.theme";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },
  devServer: {
    port: 3001,
  },
	runtimeConfig: {
		public: {
			// NUXT_PUBLIC_API_BASE from .env will override this
			apiBase: "http://localhost:3002",
		},
	},
  app: {
    head: {
      title: "TEN Project - Turborepo, Elysia, Nuxt",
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
