<template>
  <section class="relative bg-cover bg-center" style="background-image: url('/hero.jpg'); min-block-size:480px;">
    <div class="absolute inset-0 bg-black/50"></div>
    
    <div class="relative max-w-7xl mx-auto py-24 text-center text-white">
      
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight">SMOKY <span class="text-red-500">BIKE</span> ตลาดซื้อ-ขาย มอเตอร์ไซค์ ออนไลน์</h1>
      <p class="mt-3 text-lg text-gray-200">ศูนย์รวมมอเตอร์ไซค์มือสองกว่า 70,200 คัน ทั่วประเทศไทย เลือกซื้อได้ตลอด 24 ชั่วโมง</p>

      <div class="mt-12 flex justify-center">
        <div class="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6">
          <form class="space-y-6">
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="flex items-center text-sm font-medium text-gray-700 mb-1"><span class="mr-2">📍</span>ยี่ห้อ</label>
                <select class="block w-full text-gray-700 border border-gray-300 rounded-lg px-3 py-2 bg-white focus:ring-red-500 focus:border-red-500">
                  <option>เลือกยี่ห้อ</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">รุ่น</label>
                <select class="block w-full text-gray-700 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50" disabled>
                  <option>เลือก</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">โฉม</label>
                <select class="block w-full text-gray-700 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50" disabled>
                  <option>เลือก</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">พื้นที่จำหน่าย</label>
                <select class="block w-full text-gray-700 border border-gray-300 rounded-lg px-3 py-2 bg-white focus:ring-red-500 focus:border-red-500">
                  <option>เลือกภาค</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">จังหวัด</label>
                <select class="block w-full text-gray-700 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50" disabled>
                  <option>เลือกจังหวัด</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">อำเภอ</label>
                <select class="block w-full text-gray-700 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50" disabled>
                  <option>เลือกอำเภอ</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 items-end pt-2">
              
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-1">ราคามอเตอร์ไซค์</label>
                <div class="flex items-center gap-2">
                  <select class="w-1/2 border text-gray-700 border-gray-300 rounded-lg px-3 py-2 bg-white">
                    <option>1</option>
                  </select>
                  <select class="w-1/2 border text-gray-700 border-gray-300 rounded-lg px-3 py-2 bg-white">
                    <option>5,000,000</option>
                  </select>
                </div>
              </div>

              <div class="md:col-span-2">
                <button type="submit" class="w-full md:w-auto bg-red-600 text-white font-semibold px-8 py-2.5 rounded-lg shadow-md hover:bg-red-700 transition">
                  ค้นหา
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Hero + search card
</script>