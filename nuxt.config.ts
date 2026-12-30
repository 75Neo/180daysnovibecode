export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxt/ui", "@nuxt/content", "@nuxtjs/sitemap", "@nuxtjs/robots", "@nuxt/eslint"],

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
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "https://180-days-challenge.vercel.app",
    },
  },
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || "https://180-days-challenge.vercel.app",
    name: "180 Days Challenge",
    description:
      "180 ngày cai nghiện vibe code: tự tay viết thuật toán, design pattern bằng C, C++, Java rồi đổi gió sang Canvas 2D và Flappy Bird.",
    defaultLocale: "vi",
    trailingSlash: false,
  },
  app: {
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
