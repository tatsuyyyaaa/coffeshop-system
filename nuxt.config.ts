// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: [
    'vuetify/lib/styles/main.css',
    '@mdi/font/css/materialdesignicons.css'
  ],

  build: {
    transpile: ['vuetify']
  },

  runtimeConfig: {
    public: {
      baseUrl: process.env.STRAPI_BASE_URL || 'http://localhost:1337' // Add default
    }
  }
})