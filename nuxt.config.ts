// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    // <Icon> comes from modules/local-icons (registered automatically): icons are bundled at
    // build time, so visitors' browsers never fetch them from a third party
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
      // GitHub numbers on the landing page: a snapshot taken at build time (server/api/github.json.get.ts)
      routes: ["/api/github.json"],
    },
  },

  devtools: { enabled: true }
})
