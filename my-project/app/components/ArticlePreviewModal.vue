<template>
  <Transition name="modal">
    <div v-if="isOpen" class="fixed inset-0 bg-gray-900 bg-opacity-70 z-50 flex items-center justify-center p-4" @click.self="$emit('closeModal')">
      
      <div class="bg-white rounded-xl max-w-lg w-full shadow-2xl transform transition-all overflow-hidden" @click.stop>
        
        <div class="flex justify-between items-center p-5 border-b border-gray-200">
          <h3 class="text-xl font-bold text-gray-900">ตัวอย่างบทความ (ID: {{ article.id }})</h3>
          <button @click="$emit('closeModal')" class="text-gray-400 hover:text-gray-600 transition">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div class="p-6 space-y-4">
          <h4 class="text-2xl font-bold text-red-600">{{ article.title }}</h4>
          <p class="text-gray-700">
            {{ article.summary }}
          </p>

          <p class="text-sm italic text-gray-500 border-t pt-4">
            **ข้อความอ่านเพิ่มเติมชั่วคราว:** ฟีเจอร์ Pop-up นี้จะแสดงรายละเอียดบทความสั้น ๆ ก่อน โดยคุณสามารถเพิ่มเนื้อหาที่ยาวขึ้น หรือปุ่มสำหรับไปยังหน้าเต็มได้จากตรงนี้
          </p>
        </div>

        <div class="p-5 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3">
          <button @click="$emit('closeModal')" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-200 transition">
            ปิด
          </button>
          
          <NuxtLink :to="`/blog/${article.id}`" class="px-4 py-2 bg-red-600 text-white font-bold rounded-lg shadow-md hover:bg-red-700 transition">
            อ่านต่อในหน้าเต็ม
          </NuxtLink>
        </div>
      </div>

    </div>
  </Transition>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  isOpen: { type: Boolean, required: true },
  article: { type: Object, default: () => ({ id: '', title: 'Loading...', summary: '' }) },
});

defineEmits(['closeModal']);
</script>

<style scoped>
/* Transition Styles (Optional, for smooth fade effect) */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>