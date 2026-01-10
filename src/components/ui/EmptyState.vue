<script setup>
import RouteWfImg from '../Icons/RouteWF.vue'
import Safe from '../Icons/Safe.vue';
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
        <span v-if="type === 'text'" class="text-primary text-[120px]">{{ value }}</span>
        <img v-else-if="type === 'image'" :src="value" :alt="alt" />
      </div>
    </div>

    <div class="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-10 size-14 flex items-center justify-center bg-primary rounded-full">
      <RouteWfImg />
    </div>

    <div class="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 z-10 size-14 flex items-center justify-center bg-primary rounded-full">
      <Safe />
    </div>
  </div>
</template>