<template>
  <NuxtLink 
    :to="`/product/${product.id}`"
    class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden relative cursor-pointer block"
  >
    
    <div v-if="product.isVip" 
         class="absolute top-2 right-2 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10 flex items-center space-x-1">
      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
      <span>VIP</span>
    </div>

    <img 
      :src="'https://via.placeholder.com/300x200?text=' + product.title.replace(/ /g, '+')"
      :alt="product.title"
      class="w-full h-40 object-cover"
    >

    <div class="p-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
        {{ product.title }} <span class="text-sm font-normal text-gray-500">({{ product.year }})</span>
      </h3>
      
      <p class="text-xs text-gray-500 mb-3 flex items-center">
        <svg class="w-4 h-4 mr-1 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
        {{ product.location }}
      </p>

      <div class="mt-4 border-t border-gray-100 pt-3">
          <span class="text-2xl font-bold text-blue-700">
            {{ product.price }} <span class="text-base font-normal">฿</span>
          </span>
          <p class="text-sm text-orange-600 font-medium">
            เริ่มต้น {{ product.monthly }} ฿/เดือน
          </p>
      </div>

    </div>
  </NuxtLink>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  product: {
    type: Object,
    required: true,
  }, 
});
</script>