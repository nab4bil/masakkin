<script setup>
/**
 * Komponen 10/14: BookmarkButton (Tombol Simpan / Edit Favorit Cepat pada Kartu).
 * - [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas]:
 *   Terhubung ke composable `useBookmarks` (untuk cek status aktif secara reaktif) dan `useBookmarkModal`
 *   (untuk membuka modal catatan favorit).
 * - [RUBRIK UAS - UI/UX]: Menggunakan modifier `@click.stop.prevent` agar klik tombol bookmark di atas
 *   kartu `<router-link>` tidak ikut menavigasi ke halaman detail resep.
 */
import { useBookmarks } from '../composables/useBookmarks'
import { useBookmarkModal } from '../composables/useBookmarkModal'

const props = defineProps({
  recipe: {
    type: Object,
    required: true
  },
  // Ukuran tombol: 'sm' (default untuk RecipeCard) atau 'md' (untuk kartu besar FeaturedMenuSection)
  size: {
    type: String,
    default: 'sm'
  }
})

const { isBookmarked } = useBookmarks()
const { openBookmarkModal } = useBookmarkModal()
</script>

<template>
  <button
    @click.stop.prevent="openBookmarkModal(props.recipe)"
    type="button"
    class="rounded-full backdrop-blur-xs transition hover:scale-110 active:scale-95 cursor-pointer z-10"
    :class="[
      size === 'md' ? 'p-2' : 'p-1.5',
      isBookmarked(recipe.id)
        ? 'bg-[#D66D33] text-white shadow'
        : 'bg-black/40 hover:bg-black/65 text-white'
    ]"
    :title="isBookmarked(recipe.id) ? 'Edit atau hapus dari Favorit' : 'Simpan Resep'"
    :aria-label="isBookmarked(recipe.id) ? 'Edit atau hapus dari Favorit' : 'Simpan Resep'"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="w-4 h-4"
      :fill="isBookmarked(recipe.id) ? 'currentColor' : 'none'"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  </button>
</template>
