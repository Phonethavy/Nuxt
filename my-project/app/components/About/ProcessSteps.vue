<template>
  <div class="bg-gray-100 py-16">
    <div class="container mx-auto px-4 text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
        ซื้อ - ขายรถยนต์กับเรา<br />
        รู้จริง เป็นกลาง มาตรฐานโดนใจ
      </h2>
      <div class="flex justify-center gap-4 mb-12">
        <button class="bg-orange-500 text-white px-8 py-3 rounded-md font-semibold hover:bg-orange-600 transition shadow-lg">
          ขายรถ
        </button>
        <button class="bg-gray-300 text-gray-700 px-8 py-3 rounded-md font-semibold hover:bg-gray-400 transition shadow-lg">
          ซื้อรถ
        </button>
      </div>
      <div class="relative flex flex-col md:flex-row items-center justify-between">
        <div class="hidden md:block absolute w-full top-1/2 left-0 right-0 h-1 bg-gray-300 z-0"></div>

        <div class="flex flex-col items-center z-10 w-full md:w-1/3 p-4">
          <div class="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xl shadow-md">
            1
          </div>
          <div class="mt-6 p-6 bg-white border border-gray-200 rounded-lg text-center shadow-xl w-full">
            <h3 class="font-bold text-xl text-gray-800 mb-2">ลงทะเบียนขาย</h3>
            <p class="text-sm text-gray-600 mb-4">
              ลงทะเบียนและใส่รายละเอียดรถอย่างง่ายดาย
            </p>
            <button class="text-orange-500 hover:underline text-sm font-medium">
              ลงทะเบียน
            </button>
          </div>
        </div>

        <div class="flex flex-col items-center z-10 w-full md:w-1/3 p-4">
          <div class="w-12 h-12 rounded-full bg-gray-400 text-white flex items-center justify-center font-bold text-xl shadow-md">
            2
          </div>
          <div class="mt-6 p-6 bg-white border border-gray-200 rounded-lg text-center shadow-xl w-full">
            <h3 class="font-bold text-xl text-gray-800 mb-2">ตั้งราคาขาย</h3>
            <p class="text-sm text-gray-600 mb-4">
              ประเมินราคาตามมาตรฐาน Bluebook ที่น่าเชื่อถือ
            </p>
            <button class="text-orange-500 hover:underline text-sm font-medium">
              ดูราคา
            </button>
          </div>
        </div>

        <div class="flex flex-col items-center z-10 w-full md:w-1/3 p-4">
          <div class="w-12 h-12 rounded-full bg-gray-400 text-white flex items-center justify-center font-bold text-xl shadow-md">
            3
          </div>
          <div class="mt-6 p-6 bg-white border border-gray-200 rounded-lg text-center shadow-xl w-full">
            <h3 class="font-bold text-xl text-gray-800 mb-2">ประกาศขายรถ</h3>
            <p class="text-sm text-gray-600 mb-4">
              รถของคุณจะถูกโพสต์บนเว็บไซต์ทันที
            </p>
            <button class="text-orange-500 hover:underline text-sm font-medium">
              ดูประกาศ
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>