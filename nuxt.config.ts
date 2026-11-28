// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    'nuxt-icon',
    '@nuxt/image',
    "nuxt-lodash",
    "@nuxtjs/device",
    // Markdown entries for /projects/ and /research/ live in content/
    "@nuxt/content",
  ],

  content: {
    markdown: {
      // Diary headings shouldn't render as links
      anchorLinks: false,
    },
  },

  nitro: {
    prerender: {
      // GitHub numbers on the landing page: fetched once at build time (server/api/github.get.ts)
      routes: ["/api/github"],
    },
  },

  devtools: { enabled: true }
})
