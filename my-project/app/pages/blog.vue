<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <div class="container mx-auto px-4 py-12">
      
      <header class="text-center mb-10">
        <div class="flex items-center justify-center space-x-3 text-red-600">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.523 5.754 18 7.5 18s3.332.477 4.5 1.247m0-13C13.168 5.477 14.754 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.523 18.246 18 16.5 18s-3.332.477-4.5 1.247"></path></svg>
          <h1 class="text-3xl font-extrabold text-gray-800">
            บทความ Roddonjai
          </h1>
        </div>
        <p class="text-gray-500 mt-2">อัปเดตเรื่องรถยนต์ เทคนิคการซื้อ-ขาย และข่าวสารน่ารู้</p>
      </header>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        <BlogArticleCard 
          v-for="article in mockArticles" 
          :key="article.id"
          :article="article"
        />

      </div>
      
      <div class="flex justify-center mt-12 space-x-3">
        <button class="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-200 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        <button class="px-4 py-2 bg-red-600 text-white font-bold rounded-lg shadow-md">1</button>
        <button class="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-200 transition">2</button>
        <button class="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-200 transition">3</button>
        <button class="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-200 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default' 
});

// Mock Data (ใช้ ID 101, 102... เพื่อให้ตรงกับ getArticleData ใน [slug].vue)
const mockArticles = [
  { 
    id: 101, 
    title: 'รถยนต์ไฟฟ้ามือสอง: น่าลงทุนจริงหรือควรหนี?', 
    summary: 'วิเคราะห์เจาะลึกข้อดีข้อเสียของ EV มือสอง พร้อมคำแนะนำจากผู้เชี่ยวชาญด้าน Roddonjai...', 
    imageUrl: 'electric_car.jpg',
    tag: 'รีวิว',
  },
  { 
    id: 102, 
    title: '5 วิธีดูแลรักษารถให้เหมือนใหม่ แม้จะใช้งานหนักมานานหลายปี', 
    summary: 'เคล็ดลับง่ายๆ ที่ช่วยยืดอายุรถยนต์ของคุณ พร้อมประหยัดค่าซ่อมบำรุงในระยะยาว...', 
    imageUrl: 'maintenance.jpg',
    tag: 'เทคนิค',
  },
  { 
    id: 103, 
    title: 'รวมมอเตอร์ไซค์สุดฮิตราคาไม่เกิน 50,000 บาท ที่ Roddonjai', 
    summary: 'หากคุณกำลังมองหามอเตอร์ไซค์ราคาประหยัด แต่คุณภาพดี ไม่ควรพลาดบทความนี้...', 
    imageUrl: 'motorcycle_deals.jpg',
    tag: 'โปรโมชั่น',
  },
  { 
    id: 104, 
    title: 'พ.ร.บ. มอเตอร์ไซค์ คืออะไร และทำไมต้องต่อทุกปี?', 
    summary: 'ทำความเข้าใจกับ พ.ร.บ. ภาคบังคับ และขั้นตอนการต่อทะเบียนที่ไม่ยุ่งยากอีกต่อไป...', 
    imageUrl: 'insurance.jpg',
    tag: 'กฎหมาย',
  },
  { id: 105, title: 'รถยุค 90 ที่ราคาพุ่งแรงจนน่าตกใจ', summary: 'รวบรวมรถคลาสสิกที่กลายเป็นของสะสมราคาทองในตลาดมือสอง...', imageUrl: 'classic_car.jpg', tag: 'รีวิว', },
  { id: 106, title: 'เลือกสินเชื่อรถยนต์มือสองอย่างไรให้ได้ดอกเบี้ยต่ำสุด', summary: 'ขั้นตอนการเปรียบเทียบและการเจรจา...', imageUrl: 'finance.jpg', tag: 'การเงิน', },
];
</script>