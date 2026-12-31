export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxt/ui", "@nuxt/content", "@nuxt/eslint"],

  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
      subsets: ["latin", "latin-ext", "vietnamese"],
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "https://75neo.github.io/180daysnovibecode",
    },
  },
  app: {
    baseURL: "/180daysnovibecode/",
    head: {
      viewport: "width=device-width, initial-scale=1",
      charset: "utf-8",
    },
  },
  content: {
    experimental: { sqliteConnector: "native" },
    build: {
      markdown: {
        highlight: {
          theme: { light: "github-light", default: "github-light", dark: "github-dark" },
        },
        remarkPlugins: { "remark-math": {} },
        rehypePlugins: { "rehype-katex": { strict: false } },
      },
    },
  },
});
