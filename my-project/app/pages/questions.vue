<template>
  <NavBav />
  <div class="bg-gray-100 min-h-screen">
    <div class="bg-blue-900 text-white py-4 px-4 max-w-4xl mx-auto">
      <h2 class="text-xl font-bold">FAQ: คำถามที่พบบ่อย</h2>
    </div>

    <div class="max-w-4xl mx-auto py-8 px-4">
      <div class="bg-white rounded-lg shadow-lg">
        <div v-if="items.length === 0" class="p-6 text-center text-gray-500">
          ไม่พบข้อมูลคำถามที่พบบ่อย
        </div>
        <div v-else class="divide-y divide-gray-200">
          <div v-for="item in itemsSorted" :key="item._id" class="px-6 py-4">
            <div class="flex justify-between items-center cursor-pointer" @click="toggleAnswer(item._id)">
              <h3 class="text-lg font-semibold text-gray-800">{{ item.question }}</h3>
              <span>
                <svg v-if="selectedId === item._id" class="w-6 h-6 text-gray-500" fill="none" stroke="currentColor"
                  viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                </svg>
                <svg v-else class="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                </svg>
              </span>
            </div>

            <transition name="slide-fade">
              <div v-if="selectedId === item._id" class="mt-4 text-gray-700">
                <p>{{ item.answer }}</p>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </div>
  </div>
  <AppFooter />
</template>

<script setup>
import NavBav from '~/components/index/NavBav.vue';
import { ref, computed, onMounted } from 'vue';
import API_PATHS from '~/config/apiPath.ts';
import AppFooter from '~/components/AppFooter.vue';

const items = ref([]);
const selectedId = ref(null);

const itemsSorted = computed(() => {
  return [...items.value].sort((a, b) => a.order - b.order);
});

function toggleAnswer(id) {
  selectedId.value = selectedId.value === id ? null : id;
}

// ฟังก์ชันสำหรับดึงข้อมูลจาก API
async function fetchFaqs() {
  try {
    const response = await fetch(API_PATHS.GET_FAGS());
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const result = await response.json();
    items.value = result.items; // <-- แก้ไขตรงนี้
  } catch (error) {
    console.error('Failed to fetch FAQs:', error);
  }
}

// เรียกใช้ฟังก์ชัน fetchFaqs เมื่อ component ถูกสร้างขึ้นมา
onMounted(() => {
  fetchFaqs();
});
</script>

<style scoped>
/* Add a simple transition for smooth open/close effect */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease-out;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>