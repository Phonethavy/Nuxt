<template>
  <NuxtLink 
    :to="`/blog/${article.id}`" 
    class="block bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 overflow-hidden"
  >
    
    <div class="relative overflow-hidden h-48">
      <img 
        :src="'https://via.placeholder.com/600x400?text=' + article.title.replace(/ /g, '+')"
        :alt="article.title"
        class="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
      >
      <span class="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
        {{ article.tag }}
      </span>
    </div>

    <div class="p-5">
      <h3 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-red-700 transition">
        {{ article.title }}
      </h3>
      
      <p class="text-sm text-gray-600 mb-4 line-clamp-3">
        {{ article.summary }}
      </p>

      <span class="inline-flex items-center text-red-600 font-semibold text-sm hover:text-red-700 transition"> 
        อ่านเพิ่มเติม
        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
      </span>
    </div>
  </NuxtLink>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  article: {
    type: Object,
    required: true,
  },
});
</script>