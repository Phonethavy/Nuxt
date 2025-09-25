<template>
  <div class="bg-white rounded-xl shadow-xl p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-6 border-l-4 border-blue-500 pl-3">
      ข้อมูลจำเพาะและรายละเอียด
    </h2>
    
    <dl class="divide-y divide-gray-200">
      <div v-for="(item, index) in features" :key="index" :class="['py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0', { 'bg-gray-50': index % 2 === 1 }]">
        <dt class="text-sm font-medium text-gray-600">{{ item.label }}</dt>
        <dd class="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">{{ item.value }}</dd>
      </div>
      
      <div class="py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0 bg-gray-50">
        <dt class="text-sm font-medium text-gray-600">คำบรรยายจากผู้ขาย</dt>
        <dd class="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0 leading-relaxed italic">
          รถเจ้าของมือเดียว ไมล์น้อยมาก เพิ่งเช็คระยะศูนย์ Honda สภาพใหม่เทียบเท่ามือหนึ่ง ไม่มีรอยตำหนิ ไม่เคยล้ม ไม่เคยชน มาดูรถจริงไม่ผิดหวังแน่นอน
        </dd>
      </div>
    </dl>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const features = ref([
  { label: 'เลขไมล์', value: '1,500 กม.' },
  { label: 'ประเภทเชื้อเพลิง', value: 'เบนซิน' },
  { label: 'ระบบเกียร์', value: 'อัตโนมัติ (CVT)' },
  { label: 'ขนาดเครื่องยนต์', value: '157 ซีซี' },
  { label: 'สีตัวรถ', value: 'ขาว (เดิมจากโรงงาน)' },
  { label: 'ทะเบียน', value: 'กทม. (พร้อมโอน)' },
  { label: 'สถานะ', value: 'พร้อมใช้งาน' },
]);
</script>