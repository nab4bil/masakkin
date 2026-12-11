<script setup>
import HeroSlider from '../components/HeroSlider.vue'
import FeaturedMenuSection from '../components/FeaturedMenuSection.vue'
import CategoryCard from '../components/CategoryCard.vue'
import { recipes, categories } from '../data/recipes'

const featuredMain = recipes[0]
const featuredGrid = recipes.slice(1, 7)

// 4 kartu Resep Antar Pulau di Beranda: Jawa, Sulawesi, Sumatera, dan Lainnya -> /kategori
const homeCategories = [
  categories[0],
  categories[1],
  categories[2],
  {
    id: 'lainnya',
    name: 'Lainnya',
    tagline: 'Jelajahi Resep Kepulauan Lainnya',
    image: categories[4].image,
    to: '/kategori',
    isMoreCard: true
  }
]
</script>

<template>
  <div class="pb-12 space-y-10 sm:space-y-12">
    <HeroSlider />

    <FeaturedMenuSection
      :featured="featuredMain"
      :items="featuredGrid"
    />

    <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
      <hr class="border-[#7C3F1D]/20" />
    </div>

    <section class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
      <div class="flex items-end justify-between gap-4 mb-5">
        <h2 class="font-display text-2xl sm:text-[32px] font-black text-[#7C3F1D] tracking-tight">
          Resep Antar Pulau
        </h2>
        <router-link to="/kategori" class="text-xs sm:text-sm font-bold text-[#7C3F1D] hover:text-[#D66D33] transition-colors">
          Lihat Semua Pulau &rarr;
        </router-link>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <CategoryCard
          v-for="cat in homeCategories"
          :key="cat.id"
          :category="cat"
        />
      </div>
    </section>
  </div>
</template>
