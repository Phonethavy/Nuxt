<template>
  <div class="bg-white min-h-screen py-10">
    <div class="container mx-auto px-4 max-w-4xl">

      <nav class="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
        <ol class="list-none p-0 inline-flex">
          <li class="flex items-center">
            <NuxtLink to="/home" class="text-gray-500 hover:text-red-600">หน้าหลัก</NuxtLink>
            <span class="mx-2">/</span>
          </li>
          <li class="flex items-center">
            <NuxtLink to="/blog" class="text-gray-500 hover:text-red-600">บทความ</NuxtLink>
            <span class="mx-2">/</span>
          </li>
          <li class="text-gray-900 font-medium truncate max-w-xs">{{ article.title }}</li>
        </ol>
      </nav>

      <header class="mb-8">
        <span class="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {{ article.tag }}
        </span>
        
        <h1 class="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
          {{ article.title }}
        </h1>
        
        <div class="flex items-center text-sm text-gray-500 space-x-4">
          <span>โดย <span class="font-medium text-gray-700">{{ article.author }}</span></span>
          <span>|</span>
          <span>เผยแพร่เมื่อ {{ article.date }}</span>
          <span>|</span>
          <span>อ่าน {{ article.readTime }} นาที</span>
        </div>
        
        <img 
          :src="article.heroImage" 
          :alt="article.title" 
          class="w-full h-80 object-cover rounded-xl mt-6 shadow-xl"
        >
      </header>

      <section class="prose max-w-none text-gray-800 leading-relaxed text-lg">
        <div v-html="article.contentHtml"></div>
      </section>

      <section class="mt-16 pt-8 border-t border-gray-200">
        <h2 class="text-3xl font-bold text-gray-900 mb-6">บทความที่เกี่ยวข้อง</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BlogArticleCard 
            v-for="related in relatedArticles" 
            :key="related.id"
            :article="related"
          />
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const articleSlug = route.params.slug; 

// Mock ข้อมูลบทความเต็ม (จำลองการดึงข้อมูลตาม articleSlug)
const getArticleData = (id) => {
  switch (id.toString()) {
    case '101':
      return {
        id: id,
        title: 'รถยนต์ไฟฟ้ามือสอง: น่าลงทุนจริงหรือควรหนี?',
        author: 'Roddonjai Tech Team',
        date: '25 กันยายน 2568',
        readTime: 5,
        tag: 'รีวิวรถ EV',
        heroImage: 'https://via.placeholder.com/1200x500?text=EV+Review+ID+101',
        contentHtml: `
          <p>การเติบโตของรถยนต์ไฟฟ้า (EV) ในตลาดรถใหม่ ส่งผลให้มีรถ EV มือสองออกมาสู่ตลาดมากขึ้นอย่างรวดเร็ว ทำให้ผู้บริโภคมีทางเลือกที่น่าสนใจในราคาที่จับต้องได้</p>
          <h3>⚡ สภาพแบตเตอรี่คือหัวใจสำคัญ</h3>
          <p>ความกังวลหลักๆ ในการซื้อรถ EV มือสอง คือเรื่องของ<strong>แบตเตอรี่</strong> ซึ่งเป็นส่วนที่แพงที่สุดของรถ ควรตรวจสอบ State of Health (SOH) อย่างละเอียดก่อนตัดสินใจซื้อ</p>
          <p class="text-xl font-bold italic text-red-600 border-l-4 border-red-600 pl-4 py-2 mt-8">
            สรุป: คุ้มค่าถ้าแบตเตอรี่ยังมี SOH สูงและยังอยู่ในการรับประกันจากศูนย์
          </p>
        `,
      };
    case '102':
      return {
        id: id,
        title: '5 วิธีดูแลรักษารถให้เหมือนใหม่ (Maintenance Tips)',
        author: 'Roddonjai Service Center',
        date: '22 กันยายน 2568',
        readTime: 3,
        tag: 'เทคนิค',
        heroImage: 'https://via.placeholder.com/1200x500?text=Car+Maintenance+ID+102',
        contentHtml: `
          <p>การดูแลรักษารถยนต์ไม่ได้จำกัดอยู่แค่การเปลี่ยนถ่ายน้ำมันเครื่องเท่านั้น นี่คือ 5 เคล็ดลับที่ช่วยยืดอายุรถของคุณ:</p>
          <ol>
            <li><strong>ตรวจเช็คลมยางทุกสัปดาห์:</strong> ช่วยประหยัดน้ำมันและลดการสึกหรอ</li>
            <li><strong>ทำความสะอาดภายในห้องเครื่อง:</strong> ป้องกันหนูและแมลงเข้าไปทำรัง</li>
            <li><strong>เปลี่ยนไส้กรองอากาศเป็นประจำ:</strong> ช่วยให้เครื่องยนต์ทำงานได้เต็มประสิทธิภาพ</li>
          </ol>
          <p>การดูแลเล็กๆ น้อยๆ เหล่านี้จะช่วยให้รถของคุณดูเหมือนใหม่อยู่เสมอ</p>
        `,
      };
    // เพิ่ม case อื่นๆ ที่นี่ (103, 104, 105, 106)
    default:
      return {
        id: id,
        title: `บทความ ID ${id} - ไม่มีข้อมูลตัวอย่าง`,
        author: 'N/A',
        date: 'N/A',
        readTime: 0,
        tag: 'ทั่วไป',
        heroImage: `https://via.placeholder.com/1200x500?text=Article+ID+${id}+Not+Found`,
        contentHtml: `<p>ไม่พบเนื้อหาสำหรับบทความหมายเลขนี้ กรุณาตรวจสอบ ID: <strong>${id}</strong></p>`,
      };
  }
};

const article = ref(getArticleData(articleSlug));

// Mock Data for related articles (ใช้ ID อื่นๆ เพื่อไม่ให้ซ้ำกับบทความที่กำลังแสดง)
const relatedArticles = [
  { id: 103, title: 'รวมมอเตอร์ไซค์สุดฮิต', summary: 'หากคุณกำลังมองหามอเตอร์ไซค์ราคาประหยัด...', tag: 'โปรโมชั่น' },
  { id: 104, title: 'พ.ร.บ. มอเตอร์ไซค์ คืออะไร', summary: 'ทำความเข้าใจกับ พ.ร.บ. ภาคบังคับ...', tag: 'กฎหมาย' },
];
</script>

<style scoped>
.prose h3 {
  font-size: 1.75rem; 
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: #1f2937; 
}
.prose ul, .prose ol {
  padding-left: 1.5rem;
  margin-top: 1rem;
  margin-bottom: 1rem;
}
.prose li {
  margin-bottom: 0.5rem;
}
</style>