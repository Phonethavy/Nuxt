<template>
  <header class="bg-white shadow-sm">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between h-20">
        <div class="flex items-center space-x-4">
          <img src="/logo.jpg" alt="SMOKY BIKE" class="h-12 w-auto" />
          <div class="hidden sm:block">
            <div class="text-sm text-gray-600">ซื้อ-ขาย มอเตอร์ไซค์มือสอง</div>
            <div class="text-xl font-extrabold text-gray-900">SMOKY <span class="text-red-600">BIKE</span></div>
          </div>
        </div>

        <nav class="hidden md:flex space-x-8 items-end">
          <a href="#" class="text-gray-700 hover:text-red-600 pb-4 border-b-4 border-transparent hover:border-red-600">หน้าหลัก</a>
          <a href="#" class="text-gray-700 hover:text-red-600 pb-4 border-b-4 border-transparent hover:border-red-600">ซื้อ-ขาย</a>
          <a href="#" class="text-gray-700 hover:text-red-600 pb-4 border-b-4 border-transparent hover:border-red-600">ข้อมูลรถ</a>
          <a href="#" class="text-gray-700 hover:text-red-600 pb-4 border-b-4 border-transparent hover:border-red-600">แพ็กเกจ</a>
          <nuxt-link to="/questions" class="text-gray-700 hover:text-red-600 pb-4 border-b-4 border-transparent hover:border-red-600">คำถามที่พบบ่อย</nuxt-link>
          <nuxt-link to="/about" class="text-gray-700 hover:text-red-600 pb-4 border-b-4 border-transparent hover:border-red-600">เกี่ยวกับ</nuxt-link>
        </nav>

        <div class="flex items-center space-x-3">
          <button class="hidden sm:inline-block px-4 py-2 border border-gray-300 rounded-full text-gray-700">เข้าสู่ระบบ</button>
          <button class="inline-block px-4 py-2 bg-red-600 text-white rounded-full font-semibold">ลงขาย ฟรี!</button>
        </div>
      </div>
    </div>
  </header>
  
  <main>
    <nuxt-page />
  </main>
</template>

<script setup>
// NavBar styled with Tailwind
</script>