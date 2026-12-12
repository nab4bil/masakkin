<script setup>
/**
 * Halaman 3/6: RecipeDetailView (Route Dinamis: `/resep/:id` - Halaman Detail Resep).
 * - [SYARAT TUBES - Routing / RUBRIK UAS - Struktur Proyek & Routing]:
 *   Mengambil parameter `:id` dari URL melalui `useRoute()` untuk menampilkan detail 1 dari 240 resep secara dinamis.
 * - [SYARAT TUBES - Interaktivitas & Komponen]:
 *   Memuat tombol Simpan/Edit Favorit (membuka BookmarkModal), RecipeIngredientsCard (sticky),
 *   langkah memasak bernomor, Tips Dapur Tradisional dinamis (`recipe.tip`), dan RelatedRecipesSection.
 * - [SYARAT TUBES - Layout & Responsif]: Grid 12 kolom di desktop (6+6 di hero, 5+7 di bahan & langkah) yang otomatis menumpuk 1 kolom di mobile.
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import RecipeIngredientsCard from '../components/RecipeIngredientsCard.vue'
import RelatedRecipesSection from '../components/RelatedRecipesSection.vue'
import { useBookmarks } from '../composables/useBookmarks'
import { useBookmarkModal } from '../composables/useBookmarkModal'
import { recipes, handleImageError } from '../data/recipes'

const route = useRoute()
const { isBookmarked } = useBookmarks()
const { openBookmarkModal } = useBookmarkModal()

// Mencari resep berdasarkan slug `:id` di URL (fallback ke resep pertama jika ID tidak ditemukan)
const recipe = computed(() => {
  return recipes.find(r => r.id === route.params.id) || recipes[0]
})

// Rekomendasi dinamis: prioritaskan resep dari daerah yang sama, lalu lengkapi hingga 8 kartu
const otherRecipes = computed(() => {
  const sameRegion = recipes.filter(
    r => r.id !== recipe.value.id && r.region === recipe.value.region
  )
  const others = recipes.filter(
    r => r.id !== recipe.value.id && r.region !== recipe.value.region
  )
  return [...sameRegion, ...others].slice(0, 8)
})

// Metadata ringkas (Asal Daerah, Waktu Masak, Porsi, Tingkat Kesulitan) ditampilkan dalam 4 kolom kotak info
const recipeMeta = computed(() => [
  { label: 'Asal Daerah', value: recipe.value.city },
  { label: 'Waktu Masak', value: `${recipe.value.prepTime} + ${recipe.value.cookTime}` },
  { label: 'Porsi Sajian', value: `${recipe.value.baseServings} Orang` },
  { label: 'Tingkat', value: recipe.value.difficulty }
])
</script>

<template>
  <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-10 space-y-10">
    <!-- Breadcrumb Navigation -->
    <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#7C3F1D]/70">
      <router-link to="/" class="hover:text-[#D66D33] transition-colors">Beranda</router-link>
      <span>/</span>
      <router-link to="/resep" class="hover:text-[#D66D33] transition-colors">Resep</router-link>
      <span>/</span>
      <router-link
        :to="`/resep?region=${encodeURIComponent(recipe.region)}`"
        class="hover:text-[#D66D33] transition-colors"
      >
        {{ recipe.region }}
      </router-link>
      <span>/</span>
      <span class="font-bold text-[#7C3F1D] truncate">{{ recipe.title }}</span>
    </nav>

    <!-- Top Hero Split: Image + Overview -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
      <div class="lg:col-span-6 rounded-2xl overflow-hidden aspect-[16/10] shadow-md bg-[#2E1C12]">
        <img
          :src="recipe.image"
          :alt="recipe.title"
          @error="handleImageError"
          class="w-full h-full object-cover"
        />
      </div>

      <div class="lg:col-span-6 space-y-5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-3 py-1 rounded-full bg-[#7C3F1D] text-white text-xs font-bold">
            {{ recipe.region }}
          </span>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD5BE]/60 text-[#7C3F1D] text-xs font-semibold">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{{ recipe.city }}</span>
          </span>
        </div>

        <h1 class="font-display text-3xl sm:text-4xl lg:text-[42px] font-black text-[#7C3F1D] leading-tight">
          {{ recipe.title }}
        </h1>

        <p class="text-sm sm:text-base text-[#7C3F1D]/90 leading-relaxed">
          {{ recipe.description }}
        </p>

        <!-- Info Ringkas Bar -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FFD5BE]/35 border border-[#FFD5BE] rounded-2xl p-4 text-center">
          <div v-for="meta in recipeMeta" :key="meta.label" class="space-y-0.5">
            <span class="block text-[11px] uppercase tracking-wider text-[#7C3F1D]/70 font-semibold">
              {{ meta.label }}
            </span>
            <span class="block text-xs sm:text-sm font-bold text-[#7C3F1D]">
              {{ meta.value }}
            </span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <button
            @click="openBookmarkModal(recipe)"
            type="button"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer border"
            :class="
              isBookmarked(recipe.id)
                ? 'bg-[#D66D33] text-white border-[#D66D33] shadow-sm'
                : 'bg-[#7C3F1D] hover:bg-[#D66D33] text-white border-[#7C3F1D] shadow-sm'
            "
          >
            <svg
              class="w-4 h-4"
              :fill="isBookmarked(recipe.id) ? 'currentColor' : 'none'"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <span>{{ isBookmarked(recipe.id) ? 'Tersimpan di Favorit (Edit)' : 'Simpan Resep ke Favorit' }}</span>
          </button>

          <router-link
            to="/resep"
            class="px-5 py-2.5 rounded-full bg-[#FFD5BE]/45 hover:bg-[#FFD5BE] text-[#7C3F1D] text-xs sm:text-sm font-bold transition border border-[#7C3F1D]/20"
          >
            Jelajahi Resep Lain
          </router-link>
        </div>
      </div>
    </section>

    <hr class="border-[#7C3F1D]/15" />

    <!-- Main Content Split: Bahan & Pelengkap (Left) + Cara Membuat (Right) -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
      <RecipeIngredientsCard
        :ingredients="recipe.ingredients"
        :pelengkap="recipe.pelengkap"
      />

      <div class="lg:col-span-7 space-y-6">
        <div class="space-y-4">
          <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#7C3F1D]">Cara Membuat</h2>
          <ol class="space-y-3.5">
            <li
              v-for="(step, idx) in recipe.steps"
              :key="idx"
              class="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-[#FFD5BE] shadow-xs"
            >
              <span class="w-8 h-8 rounded-full bg-[#7C3F1D] text-white text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                {{ idx + 1 }}
              </span>
              <p class="text-sm sm:text-base text-[#7C3F1D]/90 leading-relaxed">
                {{ step }}
              </p>
            </li>
          </ol>
        </div>

        <div class="p-5 rounded-2xl bg-[#FFD5BE]/30 border border-[#FFD5BE] space-y-1.5">
          <h3 class="font-display text-sm font-extrabold text-[#7C3F1D] flex items-center gap-2">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span>Tips Dapur Tradisional</span>
          </h3>
          <p class="text-xs sm:text-sm text-[#7C3F1D]/85 leading-relaxed">
            {{ recipe.tip }}
          </p>
        </div>
      </div>
    </section>

    <RelatedRecipesSection :recipes="otherRecipes" />
  </div>
</template>
