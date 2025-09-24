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
  },
// runtimeConfig: {
//     public: {
//       // ใช้ชื่อตัวแปรใหม่ที่ขึ้นต้นด้วย NUXT_PUBLIC_
//       apiUrl: process.env.NUXT_PUBLIC_API_URL || "http://localhost:3000"
//     }
//   }
  
})
