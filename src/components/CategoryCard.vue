<script setup>
/**
 * Komponen 6/14: CategoryCard (Kartu Daerah / Pulau Portrait).
 * - [SYARAT TUBES - Komponen & Routing]: Mengarahkan pengguna langsung ke katalog terfilter
 *   (`/resep?region=...`) atau ke rute kustom (`category.to`, mis. `/daerah` pada kartu "Lainnya").
 * - [RUBRIK UAS - UI/UX & Tampilan Desain]: Mendukung mode `showCount` (menampilkan pil "40 Koleksi")
 *   serta mode `isMoreCard` (menampilkan ikon panah kanan besar dalam lingkaran di tengah kartu "Lainnya").
 */
import { handleImageError } from '../data/recipes'

defineProps({
  category: {
    type: Object,
    required: true
  },
  // Opsional: tampilkan jumlah resep (true di halaman /daerah, false di Beranda)
  showCount: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <router-link
    :to="category.to || `/resep?region=${encodeURIComponent(category.name)}`"
    class="group relative rounded-xl overflow-hidden h-[300px] sm:h-[360px] lg:h-[400px] block shadow-sm hover:shadow-xl transition-all duration-300"
  >
    <img
      :src="category.image"
      :alt="category.name"
      @error="handleImageError"
      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      loading="lazy"
    />
    <div
      class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15"
      :class="{ 'bg-black/25': category.isMoreCard }"
    ></div>

    <!-- Center Circular Arrow for "Lainnya" card -->
    <div
      v-if="category.isMoreCard"
      class="absolute inset-0 flex items-center justify-center pb-12 pointer-events-none"
    >
      <div
        class="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-white/90 bg-black/35 backdrop-blur-xs flex items-center justify-center text-white shadow-lg group-hover:bg-[#FFD5BE] group-hover:text-[#7C3F1D] group-hover:border-[#FFD5BE] group-hover:scale-110 transition-all duration-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-10 h-10 sm:w-12 sm:h-12 group-hover:translate-x-1 transition-transform duration-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2.5"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </div>
    </div>

    <div class="absolute inset-x-0 bottom-0 p-5 flex flex-col items-center text-center text-white">
      <h3 class="font-display text-2xl sm:text-[28px] font-black tracking-tight text-white group-hover:text-[#FFD5BE] transition-colors">
        {{ category.name }}
      </h3>
      <p class="text-xs text-white/90 mt-1 font-normal line-clamp-1">
        {{ category.tagline }}
      </p>
      <span
        v-if="showCount && category.count !== undefined"
        class="mt-3 px-4 py-1 rounded-full border border-white/80 text-[11px] font-medium text-white bg-black/25 backdrop-blur-xs"
      >
        {{ category.count }} Koleksi
      </span>
    </div>
  </router-link>
</template>
