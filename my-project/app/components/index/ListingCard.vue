<template>
  <div class="border-2 border-red-500 rounded-2xl overflow-hidden bg-white shadow-lg">
    <div class="relative">
      <img :src="img" alt="bike" class="w-full h-56 object-cover" />
      <div v-if="tag" class="absolute top-3 left-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-semibold">{{ tag }}</div>
      <div v-if="isSold" class="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-lg font-bold">ขายแล้ว</div>
    </div>
    <div class="p-4">
      <h5 class="font-semibold text-lg">{{ title }}</h5>
      <p class="text-sm text-gray-500 mt-2">{{ location }}</p>
      <div class="mt-4 flex items-center justify-between">
        <div class="text-red-600 font-bold text-lg">{{ price }}</div>
        <div class="text-sm text-gray-600">{{ tagPrice }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: String,
  location: String,
  price: String,
  tagPrice: String,
  img: String,
  tag: String,
  isSold: Boolean
})
</script>
