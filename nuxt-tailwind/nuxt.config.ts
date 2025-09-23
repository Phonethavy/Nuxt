// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // ใช้ CSS ของเราเอง
  css: ['~/assets/css/main.css'],

  // ใช้ PostCSS กับ Tailwind
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
})
