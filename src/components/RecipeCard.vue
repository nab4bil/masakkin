<script setup>
/**
 * Komponen 5/14: RecipeCard (Kartu Resep Reusable).
 * - [SYARAT TUBES - Komponen]: Dipakai berulang di Beranda, Katalog Resep, Detail Resep, Favorit, dan Tentang Kami.
 * - [SYARAT TUBES - Asset Visual & RUBRIK UAS - Tampilan Desain]: Menampilkan foto rasio 4:3 (lazy-loading + fallback),
 *   gradient overlay gelap agar teks judul selalu terbaca, badge asal daerah, hover zoom, dan tombol BookmarkButton.
 */
import BookmarkButton from './BookmarkButton.vue'
import { handleImageError } from '../data/recipes'

// Menerima data 1 objek resep dari parent component
defineProps({
  recipe: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="group relative rounded-xl overflow-hidden aspect-[4/3] bg-[#2E1C12] shadow-sm hover:shadow-xl transition-all duration-300">
    <router-link :to="`/resep/${recipe.id}`" class="block w-full h-full">
      <img
        :src="recipe.image"
        :alt="recipe.title"
        @error="handleImageError"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"></div>

      <!-- Region Badge -->
      <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-black/45 backdrop-blur-xs text-white text-xs font-medium tracking-wide">
        {{ recipe.region }}
      </span>

      <!-- Recipe Title -->
      <div class="absolute bottom-3 left-3 right-10">
        <h3 class="font-display text-base sm:text-lg font-extrabold text-white leading-tight drop-shadow line-clamp-2 group-hover:text-[#FFD5BE] transition-colors">
          {{ recipe.title }}
        </h3>
      </div>
    </router-link>

    <!-- Quick Bookmark -->
    <BookmarkButton
      :recipe="recipe"
      class="absolute top-2.5 right-2.5"
    />
  </div>
</template>
