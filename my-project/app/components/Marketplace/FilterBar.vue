<template>
  <div class="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
    <div class="flex justify-between items-center cursor-pointer" @click="toggleFilters">
      <h2 class="text-xl font-semibold text-gray-800 flex items-center">
        <svg class="w-6 h-6 mr-3 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
        ตัวกรองการค้นหา
      </h2>
      <button class="text-gray-500 hover:text-orange-500 transition">
        <span v-if="isOpen">ซ่อนตัวกรอง</span>
        <span v-else>แสดงตัวกรอง</span>
      </button>
    </div>

    <div v-if="isOpen" class="mt-6 border-t pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">ยี่ห้อ/รุ่น</label>
        <select class="w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
          <option>เลือกยี่ห้อ</option>
          <option>Honda</option>
          <option>Yamaha</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">ปีต่ำสุด</label>
        <input type="number" placeholder="เช่น 2018" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">ราคาสูงสุด (บาท)</label>
        <input type="number" placeholder="เช่น 5,000,000" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">จังหวัด</label>
        <select class="w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
          <option>กรุงเทพมหานคร</option>
          <option>เชียงใหม่</option>
        </select>
      </div>
      
      <div class="sm:col-span-2 lg:col-span-4 flex justify-end pt-4">
        <button class="px-8 py-2 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition shadow-md">
          <span class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            ค้นหา
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isOpen = ref(false); // เริ่มต้นด้วยการซ่อนตัวกรอง

const toggleFilters = () => {
  isOpen.value = !isOpen.value;
};
</script>