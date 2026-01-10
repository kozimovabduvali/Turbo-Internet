<template>
  <div
    class="bg-brand-card border border-primary/40 rounded-2xl p-6 min-h-55.75 animate-pulse"
  >
    <!-- User -->
    <div class="flex items-center gap-2 mb-4">
      <div class="size-12 rounded-full bg-white/20"></div>

      <div class="flex-1">
        <div class="h-4 w-24 bg-white/20 rounded mb-2"></div>
        <div class="h-3 w-16 bg-white/10 rounded"></div>
      </div>
    </div>

    <!-- Stars -->
    <div class="flex gap-1 mb-4">
      <div
        v-for="i in 5"
        :key="i"
        class="size-4 bg-white/20 rounded"
      ></div>
    </div>

    <!-- Text -->
    <div class="space-y-2">
      <div class="h-4 bg-white/10 rounded w-full"></div>
      <div class="h-4 bg-white/10 rounded w-5/6"></div>
      <div class="h-4 bg-white/10 rounded w-4/6"></div>
    </div>
  </div>
</template>
