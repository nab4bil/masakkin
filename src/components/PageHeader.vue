<script setup>
/**
 * Komponen 9/14: PageHeader (Judul & Subjudul Standar Halaman).
 * - [SYARAT TUBES - Komponen / RUBRIK UAS - Tampilan Desain]: Komponen reusable yang dipakai di
 *   RecipesView, CategoriesView, FavoritesView, dan AboutView agar tipografi heading antar-halaman seragam.
 */
defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  }
})
</script>

<template>
  <div class="text-center max-w-3xl mx-auto space-y-2.5">
    <h1 class="font-display text-3xl sm:text-[40px] font-extrabold text-[#7C3F1D] leading-tight">
      {{ title }}
    </h1>
    <p v-if="subtitle" class="text-sm sm:text-base text-[#7C3F1D]/85">
      {{ subtitle }}
    </p>
  </div>
</template>
