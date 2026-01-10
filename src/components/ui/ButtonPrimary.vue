<template>
  <button :class="[
    baseClass,
    sizeClass,
    variantClass
  ]">
    {{ title }}
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  size?: 'sm' | 'md'
  variant?: 'primary' | 'white'
}>()

const baseClass =
  'w-full md:w-max font-medium inline-flex items-center justify-center transition duration-200'

const sizeClass = {
  sm: 'min-w-20 min-h-8.5 rounded-md px-4 py-2',
  md: 'min-h-15 rounded-2xl py-4.25 px-5',
}[props.size ?? 'md']

const variantClass = {
  primary: 'bg-primary text-white hover:bg-primary/90 gradient-button',
  white: 'bg-white text-primary hover:bg-gray-100 border border-gray-200'
}[props.variant ?? 'primary']
</script>
