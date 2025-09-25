<template>
  <div :class="[
      'bg-white rounded-2xl shadow-xl transition-all duration-300',
      isRecommended ? 'border-4 border-orange-500 transform scale-105' : 'border border-gray-200 hover:shadow-2xl'
    ]">

    <div class="p-8 text-center">
      
      <div v-if="isRecommended" class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
        ยอดนิยม
      </div>
      
      <h3 class="text-2xl font-bold mb-2" :class="isRecommended ? 'text-orange-600' : 'text-gray-800'">
        {{ tier }}
      </h3>
      
      <p class="text-gray-500 mb-6">{{ description }}</p>

      <div class="flex items-center justify-center mb-6">
        <span class="text-5xl font-extrabold" :class="isRecommended ? 'text-orange-600' : 'text-gray-900'">
          {{ price }}
        </span>
        <span v-if="unit" class="text-lg text-gray-500 ml-2 mt-3">
          {{ unit }}
        </span>
      </div>

      <ul class="text-left space-y-3 mb-8">
        <li v-for="(feature, index) in features" :key="index" class="flex items-center">
          <svg class="w-5 h-5 mr-3 flex-shrink-0" 
               :class="isRecommended ? 'text-orange-500' : 'text-green-500'" 
               fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <span class="text-gray-700">{{ feature }}</span>
        </li>
      </ul>

      <button :class="[
          'w-full py-3 rounded-lg font-semibold transition-all duration-300',
          isRecommended 
            ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-200'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        ]">
        {{ buttonText }}
      </button>

    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  tier: String,
  price: String,
  unit: {
    type: String,
    default: '',
  },
  description: String,
  features: Array,
  buttonText: String,
  isRecommended: {
    type: [Boolean, String],
    default: false,
  }
});
</script>