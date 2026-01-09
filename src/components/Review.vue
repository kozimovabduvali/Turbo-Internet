<template>
  <section id="review" class="py-10 md:py-15 lg:py-20 overflow-x-hidden">
    <div class="container-base">
      <div class="text-center w-full max-w-158.5 mx-auto mb-8">
        <HeadingBlock tittle="84 % наших пользователей рекомендуют сервис друзьям" class="mb-4" />
        <p class="text-brand-gray text-[17px]/6">
          Турбо Интернет, который ускоряет видео и делает интернет стабильным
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
          <SwiperSlide v-for="review in reviews" :key="review.id">
            <div class="bg-brand-card border border-primary/40 overflow-hidden rounded-2xl p-6 min-h-55.75">
              <div class="flex items-center gap-2 mb-4">
                <div
                  class="shrink-0 flex items-center justify-center size-12 border border-primary/40 rounded-full gradient-user__card">
                  <img :src="review.img" alt="icon" />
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
        <ButtonPrimary title="Купить Турбо Интернет" />
      </div>
    </div>
  </section>
</template>
<script setup>
import ButtonPrimary from './ui/ButtonPrimary.vue'
import HeadingBlock from './ui/HeadingBlock.vue'
import StarIcon from './ui/StarIcon.vue'
import userImage from '../assets/icons/review-user.svg'

import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import '../style.css'

const modules = [Navigation]

const reviews = [
  {
    id: 1,
    img: userImage,
    name: 'Евгения',
    date: '5 ноября, 2024',
    rating: 5,
    text: 'Хороший сервис, всё работает быстро. Купила для семьи, чтобы всегда была связь'
  },
  {
    id: 2,
    img: userImage,
    name: 'Александр',
    date: '12 ноября, 2024',
    rating: 5,
    text: 'Интернет стал стабильнее, видео больше не тормозит. Очень доволен'
  },
  {
    id: 3,
    img: userImage,
    name: 'Мария',
    date: '20 ноября, 2024',
    rating: 4,
    text: 'Хорошее решение для мобильного интернета, особенно в дороге'
  },
  {
    id: 4,
    img: userImage,
    name: 'Иван',
    date: '2 декабря, 2024',
    rating: 5,
    text: 'Подключил за пару минут, работает отлично'
  }
]
</script>
