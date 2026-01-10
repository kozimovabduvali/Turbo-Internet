<script setup>
import ButtonPrimary from './ui/ButtonPrimary.vue'
import HeadingBlock from './shared/HeadingBlock.vue'
import StarIcon from './Icons/StarIcon.vue'

import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import '../style.css'

import { useReviews } from '../composables/useReviews'
import ReviewSkeleton from './ui/ReviewSkeleton.vue'

const modules = [Navigation]
const { reviews, loading, error } = useReviews()
</script>



<template>
  <section id="review" class="py-10 md:py-15 lg:py-20 overflow-x-hidden">
    <div class="container-base">
      <div class="text-center w-full max-w-158.5 mx-auto mb-8">
        <HeadingBlock tittle="84% of our users recommend the service to their friends" class="mb-4" />
        <p class="text-brand-gray text-[17px]/6">
          Turbo Internet, which speeds up video and makes the Internet stable
        </p>
      </div>
      <div>

        <Swiper :modules="modules" :space-between="16" :loop="false" :navigation="{
          nextEl: '.review-next',
          prevEl: '.review-prev'
        }" :breakpoints="{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 2.5 }
        }" class="mb-8 !overflow-visible">
          <!-- LOADING -->
          <SwiperSlide v-if="loading" v-for="i in 5" :key="'s-' + i">
            <ReviewSkeleton />
          </SwiperSlide>
          <!-- ERROR -->
          <SwiperSlide v-else-if="error">
            <div class="text-center text-red-400 p-6">
              {{ error }}
            </div>
          </SwiperSlide>

          <!-- DATA -->
          <SwiperSlide v-else v-for="review in reviews" :key="review.id">
            <div class="bg-brand-card border border-primary/40 overflow-hidden rounded-2xl p-6 min-h-55.75">
              <div class="flex items-center gap-2 mb-4">
                <div
                  class="shrink-0 flex items-center justify-center size-12 border border-primary/40 rounded-full gradient-user__card">
                  <img :src="review.img" alt="icon" class="size-6 object-cover rounded-full" />
                </div>
                <div>
                  <h3 class="text-lg">
                    {{ review.name }}
                  </h3>
                  <p class="text-brand-gray text-xs">
                    {{ review.date }}
                  </p>
                </div>
              </div>

              <!-- Rating -->
              <div class="flex items-center gap-1 mb-4">
                <StarIcon v-for="n in review.rating" :key="n" />
              </div>

              <p class="text-brand-gray text-lg">
                {{ review.text }}
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
        <!-- Navigation -->
        <div class="flex items-center justify-center gap-4 mb-8">
          <button
            class="review-prev gradient-navigation__btn size-10 bg-primary/40 flex items-center justify-center rounded-full">
            <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.58325 16.5834L0.583252 8.58337L8.58325 0.583374" stroke="#8B5CF6" stroke-width="1.16667"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button
            class="review-next gradient-navigation__btn size-10 bg-primary/40 flex items-center justify-center rounded-full">
            <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.583252 16.5834L8.58325 8.58337L0.583252 0.583374" stroke="white" stroke-width="1.16667"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>

      </div>
      <div class="w-full max-w-55 mx-auto">
        <ButtonPrimary title="Buy Turbo Internet" />
      </div>
    </div>
  </section>
</template>