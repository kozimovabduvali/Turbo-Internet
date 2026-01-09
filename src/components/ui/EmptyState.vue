<script setup>

defineProps({
  type: {
    type: String,
    default: 'text'
  },
  value: String,
  alt: String
})
</script>

<template>
  <div class="size-70 relative">
    <div class="size-full flex items-center justify-center border  border-primary/40 gradient-empty rounded-full">
      <div class="size-35 flex items-center justify-center gradient-empty__more">
        <span v-if="type === 'text'" class="text-primary text-[120px]" >{{ value }}</span>
        <img v-else-if="type === 'image'" :src="value" :alt="alt" />
      </div>
    </div>
  </div>
</template>
