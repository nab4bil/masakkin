<script setup>
/**
 * Komponen 4/14: FeaturedMenuSection (Section "MENU WAJIB COBA!" di Beranda).
 * - [SYARAT TUBES - Komponen & Layout]: Menggunakan komposisi Grid Tailwind asimetris (12 kolom di desktop:
 *   5 kolom untuk 1 kartu besar utama + 7 kolom untuk grid 6 kartu kecil), tanpa <table>.
 * - [SYARAT TUBES - Responsif]: Otomatis menumpuk menjadi 1 kolom di mobile/tablet dan side-by-side di desktop (lg:).
 */
import RecipeCard from './RecipeCard.vue'
import BookmarkButton from './BookmarkButton.vue'
import { handleImageError } from '../data/recipes'

// Menerima 1 resep unggulan utama (featured) dan array 6 resep pendamping (items) dari HomeView via Props
defineProps({
  featured: {
    type: Object,
    required: true
  },
  items: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
    <h2 class="font-display text-2xl sm:text-[32px] font-black text-[#7C3F1D] uppercase tracking-tight mb-5">
      MENU WAJIB COBA!
    </h2>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
      <!-- Left: 1 Large Featured Card -->
      <div class="lg:col-span-5 relative group rounded-xl overflow-hidden min-h-[300px] sm:min-h-[380px] lg:min-h-full bg-[#2E1C12] shadow-sm hover:shadow-xl transition-all duration-300">
        <router-link :to="`/resep/${featured.id}`" class="block w-full h-full">
          <img
            :src="featured.image"
            :alt="featured.title"
            @error="handleImageError"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15"></div>

          <span class="absolute top-4 left-4 px-3 py-1 rounded bg-black/45 backdrop-blur-xs text-white text-xs sm:text-sm font-semibold">
            {{ featured.region }}
          </span>

          <div class="absolute bottom-5 left-5 right-5 text-white">
            <h3 class="font-display text-2xl sm:text-3xl font-black leading-tight mb-2 group-hover:text-[#FFD5BE] transition-colors">
              {{ featured.title }}
            </h3>
            <p class="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-4">
              {{ featured.description }}
            </p>
          </div>
        </router-link>

        <BookmarkButton
          :recipe="featured"
          size="md"
          class="absolute top-4 right-4"
        />
      </div>

      <!-- Right: 6 Smaller Cards (2 rows x 3 columns) -->
      <div class="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
        <RecipeCard
          v-for="item in items"
          :key="item.id"
          :recipe="item"
        />
      </div>
    </div>
  </section>
</template>
