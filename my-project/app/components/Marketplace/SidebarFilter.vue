<template>
  <aside class="bg-white p-6 rounded-xl shadow-xl border border-gray-200 sticky top-4">
    <h2 class="text-2xl font-bold text-gray-800 mb-6 border-b border-orange-200 pb-3 flex items-center">
      <svg class="w-6 h-6 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
      ข้อมูลมอเตอร์ไซค์
    </h2>

    <div class="space-y-6 mb-8">
      <div>
        <label for="brand" class="block text-sm font-medium text-gray-700 mb-1">รุ่นรถยนต์/มอเตอร์ไซค์</label>
        <select id="brand" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
          <option value="">ทั้งหมด</option>
          <option value="honda">Honda</option>
          <option value="kawasaki">Kawasaki</option>
          <option value="yamaha">Yamaha</option>
          <option value="ducati">Ducati</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">ปีที่ผลิต (Min - Max)</label>
        <div class="flex space-x-2">
          <input type="number" placeholder="ต่ำสุด" class="w-1/2 rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
          <input type="number" placeholder="สูงสุด" class="w-1/2 rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
        </div>
      </div>
      
      <div>
        <label for="location" class="block text-sm font-medium text-gray-700 mb-1">ที่ตั้งจำหน่าย</label>
        <select id="location" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
          <option value="">เลือกจังหวัด</option>
          <option value="bkk">กรุงเทพมหานคร</option>
          <option value="chiangmai">เชียงใหม่</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">ช่วงราคา (บาท)</label>
        <div class="flex space-x-2">
          <input type="number" placeholder="ต่ำสุด" class="w-1/2 rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
          <input type="number" placeholder="สูงสุด" class="w-1/2 rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50">
        </div>
      </div>
    </div>
    
    <div class="space-y-3 mb-8 border-t border-gray-200 pt-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-3">ตัวเลือกเพิ่มเติม</h3>
      
      <div class="flex items-center">
        <input id="installment" type="checkbox" class="h-4 w-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500">
        <label for="installment" class="ml-3 text-sm text-gray-700">ผ่อนได้</label>
      </div>
      
      <div class="flex items-center">
        <input id="new" type="checkbox" class="h-4 w-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500">
        <label for="new" class="ml-3 text-sm text-gray-700">รถใหม่</label>
      </div>

      <div class="flex items-center">
        <input id="electric" type="checkbox" class="h-4 w-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500">
        <label for="electric" class="ml-3 text-sm text-gray-700">ประหยัดน้ำมัน/ไฟฟ้า</label>
      </div>
    </div>
    
    <button class="w-full py-3 bg-red-700 text-white font-semibold rounded-lg hover:bg-red-800 transition shadow-lg">
      ค้นหา
    </button>
  </aside>
</template>