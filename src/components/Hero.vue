<script setup>
import ButtonPrimary from './ui/ButtonPrimary.vue';
import EmptyState from './ui/EmptyState.vue';
import LightningIcon from '../assets/icons/lightning.svg';

</script>


<template>
  <section class="hero-main-gradient py-10 md:py-15 lg:py-20">
    <div class="container-base flex items-center justify-between gap-10">
      <!-- left -->
      <div class="w-full max-w-131.5">
        <h1 class="text-[42px]/[52px] lg:text-[52px]/[62px] mb-4">
          Ваш интернет будет работать <br>
          <span class="text-gradient">
            быстро и стабильно
          </span>
        </h1>

        <p class="text-brand-gray text-lg mb-8">
          Включите ускоритель YouTube и соцсетей за 1 минуту
        </p>
        <ButtonPrimary title="Купить Турбо Интернет" />
      </div>
      <!-- Right -->
      <div>
        <EmptyState type="image" :value="LightningIcon" />
        <!-- <EmptyState type="text" value="?" /> -->
      </div>
    </div>
  </section>
</template>


<style scoped>
.text-gradient {
  background: linear-gradient(180deg, #8B5CF6 0%, #A855F7 50%, #8B5CF6 100%),
    linear-gradient(0deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>