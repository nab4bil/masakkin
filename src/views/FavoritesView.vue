<script setup>
/**
 * Halaman 5/6: FavoritesView (Route: `/favorit` - Daftar Resep Favorit Tersimpan).
 * - [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas & UI/UX]:
 *   1. Membaca koleksi tersimpan dari `useBookmarks()` (localStorage) dan menggabungkannya dengan detail resep.
 *   2. Menyediakan tombol hapus cepat (ikon tempat sampah) dengan fitur Undo melalui ToastNotification.
 *   3. Menyediakan tombol "Edit Catatan" untuk membuka kembali BookmarkModal beserta catatan lama pengguna.
 *   4. Menampilkan Empty State informatif + rekomendasi 4 menu jika belum ada resep yang disimpan.
 */
import { computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import RelatedRecipesSection from '../components/RelatedRecipesSection.vue'
import { recipes, handleImageError } from '../data/recipes'
import { useBookmarks } from '../composables/useBookmarks'
import { useBookmarkModal } from '../composables/useBookmarkModal'

const { savedItems, removeWithUndo } = useBookmarks()
const { openBookmarkModal } = useBookmarkModal()

// Menggabungkan ID tersimpan (id, note, savedAt) dari localStorage dengan objek resep lengkap dari recipes.js
const bookmarkedRecipes = computed(() => {
  return savedItems.value
    .map(item => {
      const recipeData = recipes.find(r => r.id === item.id)
      if (!recipeData) return null
      return {
        ...recipeData,
        userNote: item.note,
        savedAt: item.savedAt
      }
    })
    .filter(Boolean)
})

// Rekomendasi 4 resep yang belum difavoritkan (ditampilkan saat halaman Favorit masih kosong)
const recommendedRecipes = computed(() => {
  const savedIds = new Set(savedItems.value.map(i => i.id))
  return recipes.filter(r => !savedIds.has(r.id)).slice(0, 4)
})
</script>

<template>
  <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-8">
    <PageHeader
      title="Resep Favorit Tersimpan"
      subtitle="Daftar resep yang sudah kamu simpan dari masakkin."
    />

    <!-- Counter & Divider -->
    <div class="border-b border-[#7C3F1D]/30 pb-3 flex items-center justify-between text-sm sm:text-base text-[#7C3F1D]">
      <span>Tersimpan {{ bookmarkedRecipes.length }} resep favorit</span>
      <router-link
        v-if="bookmarkedRecipes.length > 0"
        to="/resep"
        class="text-xs sm:text-sm font-bold text-[#7C3F1D] hover:text-[#D66D33] transition-colors"
      >
        + Tambah Resep Lain
      </router-link>
    </div>

    <!-- Saved Cards Grid -->
    <div v-if="bookmarkedRecipes.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <div
        v-for="recipe in bookmarkedRecipes"
        :key="recipe.id"
        class="bg-white rounded-xl overflow-hidden border border-[#FFD5BE] shadow-sm hover:shadow-lg transition flex flex-col justify-between"
      >
        <div>
          <div class="relative aspect-[4/3] overflow-hidden">
            <img :src="recipe.image" :alt="recipe.title" @error="handleImageError" class="w-full h-full object-cover" />
            <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-black/50 text-white text-xs font-medium">
              {{ recipe.region }}
            </span>
            <button
              @click="removeWithUndo(recipe)"
              type="button"
              class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 hover:bg-red-50 text-red-600 flex items-center justify-center shadow hover:scale-110 active:scale-95 cursor-pointer transition"
              title="Hapus dari Favorit"
              aria-label="Hapus dari Favorit"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          <div class="p-4 space-y-2">
            <span class="text-[11px] text-[#7C3F1D]/60">Disimpan {{ recipe.savedAt }}</span>
            <h3 class="font-display text-lg font-extrabold text-[#7C3F1D]">
              {{ recipe.title }}
            </h3>
            <p class="text-xs text-[#7C3F1D]/80 line-clamp-2 leading-relaxed">
              {{ recipe.description }}
            </p>
            <div v-if="recipe.userNote" class="p-2.5 rounded-lg bg-[#FFD5BE]/35 text-xs text-[#7C3F1D]">
              <strong>Catatan:</strong> {{ recipe.userNote }}
            </div>
          </div>
        </div>

        <div class="p-4 pt-0 flex items-center gap-2">
          <button
            @click="openBookmarkModal(recipe)"
            type="button"
            class="px-3 py-2 rounded-lg border border-[#7C3F1D]/30 hover:bg-[#FFD5BE]/40 text-[#7C3F1D] text-xs font-bold transition cursor-pointer shrink-0"
          >
            Edit Catatan
          </button>
          <router-link
            :to="`/resep/${recipe.id}`"
            class="flex-1 text-center py-2 rounded-lg bg-[#7C3F1D] hover:bg-[#D66D33] text-white text-xs font-bold transition"
          >
            Buka Resep &rarr;
          </router-link>
        </div>
      </div>
    </div>

    <!-- Empty State Banner + Rekomendasi Menu -->
    <div v-else class="space-y-10">
      <div class="bg-[#FFD5BE]/20 border border-[#FFD5BE] rounded-2xl p-8 sm:p-10 text-center space-y-4">
        <div class="w-12 h-12 rounded-full bg-[#FFD5BE] text-[#7C3F1D] flex items-center justify-center mx-auto">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
        <div class="space-y-1.5">
          <h2 class="font-display text-xl font-extrabold text-[#7C3F1D]">Belum Ada Resep Favorit</h2>
          <p class="text-sm text-[#7C3F1D]/75 max-w-lg mx-auto">
            Klik ikon bookmark pada kartu resep di bawah atau di halaman katalog untuk menyimpan resep pilihanmu beserta catatan memasak pribadi.
          </p>
        </div>
        <router-link
          to="/resep"
          class="inline-block px-6 py-2.5 rounded-full bg-[#7C3F1D] hover:bg-[#D66D33] text-white text-xs sm:text-sm font-bold transition"
        >
          Jelajahi Semua Resep
        </router-link>
      </div>

      <RelatedRecipesSection
        title="Rekomendasi Menu untuk Kamu Simpan"
        :recipes="recommendedRecipes"
      />
    </div>
  </div>
</template>
