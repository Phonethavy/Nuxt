<template>
  <section class="relative bg-cover bg-center" style="background-image: url('/hero.jpg'); min-block-size:420px;">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative max-w-7xl mx-auto py-24 text-center text-white">
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight">SMOKY <span class="text-red-500">BIKE</span> ตลาดซื้อ-ขาย มอเตอร์ไซค์ ออนไลน์</h1>
      <p class="mt-3 text-lg text-gray-200">ศูนย์รวมมอเตอร์ไซค์มือสองกว่า 70,200 คัน ทั่วประเทศไทย เลือกซื้อได้ตลอด 24 ชั่วโมง</p>

      <div class="mt-12 flex justify-center">
        <div class="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6">
          <form class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="flex items-center text-sm font-medium text-gray-700"><span class="mr-2">📍</span>ยี่ห้อ</label>
                <select class="mt-1 block w text-gray-700 -full border border-gray-300 rounded px-3 py-2 bg-white">
                  <option>เลือกยี่ห้อ</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">รุ่น</label>
                <select class="mt-1 block w text-gray-700 -full border border-gray-300 rounded px-3 py-2 bg-gray-50" disabled>
                  <option>เลือก</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">โฉม</label>
                <select class="mt-1 block w text-gray-700 -full border border-gray-300 rounded px-3 py-2 bg-gray-50" disabled>
                  <option>เลือก</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">พื้นที่จำหน่าย</label>
                <select class="mt-1 block w text-gray-700 -full border border-gray-300 rounded px-3 py-2 bg-white">
                  <option>เลือกภาค</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">จังหวัด</label>
                <select class="mt-1 block w text-gray-700 -full border border-gray-300 rounded px-3 py-2 bg-gray-50" disabled>
                  <option>เลือกจังหวัด</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">อำเภอ</label>
                <select class="mt-1 block w text-gray-700 -full border border-gray-300 rounded px-3 py-2 bg-gray-50" disabled>
                  <option>เลือกอำเภอ</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label class="block text-sm font-medium text-gray-700">ราคามอเตอร์ไซค์</label>
                <div class="flex gap-2">
                  <select class="w-1/3 border text-gray-700 border-gray-300 rounded px-3 py-2 bg-white">
                    <option>1</option>
                  </select>
                  <select class="w-2/3 border text-gray-700 border-gray-300 rounded px-3 py-2 bg-white">
                    <option>5,000,000</option>
                  </select>
                </div>
              </div>
              <div class="md:col-span-2 flex justify-end">
                <button type="submit" class="bg-red-600 text-white px-6 py-2 rounded-full shadow">ค้นหา</button>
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
