<template>
  <div class="bg-white py-16">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
        ติดต่อเรา
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div class="bg-gray-100 rounded-lg p-8 shadow-lg">
          <h3 class="text-2xl font-semibold text-gray-800 mb-4">ข้อมูลการติดต่อ</h3>
          <p class="text-gray-600 mb-6">
            หากมีข้อสงสัยหรือต้องการสอบถามข้อมูลเพิ่มเติม กรุณาติดต่อเราผ่านช่องทางด้านล่าง
          </p>
          <ul class="space-y-4 text-gray-700">
            <li class="flex items-center gap-4">
              <svg class="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h14a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V3zm2 2h12v10H4V5zm-2 2h2v2H2V7zm0 4h2v2H2v-2zM2 11h2v2H2v-2zM2 13h2v2H2v-2zM4 11h2v2H4v-2zM4 13h2v2H4v-2zM6 11h2v2H6v-2zM6 13h2v2H6v-2zM8 11h2v2H8v-2zM8 13h2v2H8v-2zM10 11h2v2h-2v-2zM10 13h2v2h-2v-2zM12 11h2v2h-2v-2zM12 13h2v2h-2v-2zM14 11h2v2h-2v-2zM14 13h2v2h-2v-2zM16 11h2v2h-2v-2zM16 13h2v2h-2v-2zM18 11h2v2h-2v-2zM18 13h2v2h-2v-2zM20 11h2v2h-2v-2zM20 13h2v2h-2v-2zM20 11h2v2h-2v-2zM20 13h2v2h-2v-2zM20 11h2v2h-2v-2zM20 13h2v2h-2v-2zM20 11h2v2h-2v-2zM20 13h2v2h-2v-2z"></path></svg>
              <span>+66 81 234 5678</span>
            </li>
            <li class="flex items-center gap-4">
              <svg class="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
              <span>contact@roddonjai.com</span>
            </li>
            <li class="flex items-center gap-4">
              <svg class="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.051 1.051a.5.5 0 01.448.077l9 5a.5.5 0 010 .844l-9 5a.5.5 0 01-.525-.098L1.75 8.75a.5.5 0 01.378-.857L5 7.75V3a.5.5 0 01.051-.25zM10 12.5a.5.5 0 01.5-.5h5a.5.5 0 01.5.5v5a.5.5 0 01-.5.5h-5a.5.5 0 01-.5-.5v-5z" clip-rule="evenodd"></path></svg>
              <span>123 ถนนสุขุมวิท, แขวงคลองตัน, กรุงเทพฯ 10110</span>
            </li>
          </ul>
        </div>

        <div class="bg-gray-100 rounded-lg p-8 shadow-lg">
          <h3 class="text-2xl font-semibold text-gray-800 mb-4">ส่งข้อความถึงเรา</h3>
          <form @submit.prevent="submitForm" class="space-y-4">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700">ชื่อ - นามสกุล</label>
              <input type="text" id="name" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50 transition" />
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700">อีเมล</label>
              <input type="email" id="email" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50 transition" />
            </div>
            <div>
              <label for="message" class="block text-sm font-medium text-gray-700">ข้อความ</label>
              <textarea id="message" rows="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50 transition"></textarea>
            </div>
            <button type="submit" class="w-full py-2 px-4 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 transition">
              ส่งข้อความ
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// ใน Nuxt 3, ใช้ script setup เพื่อเขียนโค้ด Vue 3 Composition API
const submitForm = () => {
  alert('Form Submitted!');
};
</script>