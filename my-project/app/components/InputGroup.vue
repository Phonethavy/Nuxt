<template>
  <div>
    <label :for="id" class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }}
    </label>
    <input 
      :id="id" 
      :type="type" 
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :required="required"
      class="appearance-none relative block w-full px-4 py-2 border border-gray-300 rounded-lg placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm shadow-sm"
    />
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

// สร้าง ID อัตโนมัติเพื่อผูก Label กับ Input
const generateId = (label) => `input-${label.toLowerCase().replace(/\s/g, '-')}`;
const props = defineProps({
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  modelValue: { type: [String, Number], default: '' }, // ใช้สำหรับ v-model
  required: { type: Boolean, default: false },
});

const id = generateId(props.label);

defineEmits(['update:modelValue']);
</script>