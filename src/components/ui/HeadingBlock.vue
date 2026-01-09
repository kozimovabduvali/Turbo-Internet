<script setup>
defineProps({
  tittle: String
})
</script>
<template>
  <h2 class="text-center text-[28px]/8 md:text-4xl lg:text-[42px]/12.5">
    {{ tittle }}
  </h2>
</template>