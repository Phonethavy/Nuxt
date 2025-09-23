import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  // โหลด CSS หลัก
  css: [
    './assets/css/main.css'
  ],

  // ใช้ Tailwind ผ่าน Vite plugin
  vite: {
    plugins: [
      tailwindcss()
    ]
  }
})
