/**
 * Composable useBookmarkModal (Controller Global untuk Modal Favorit).
 * - [SYARAT TUBES - Framework & Interaktivitas]: Menggunakan Vue 3 Composition API (ref) agar komponen apa pun
 *   (BookmarkButton, RecipeDetailView, FavoritesView) dapat membuka satu instance BookmarkModal yang sama.
 */
import { ref } from 'vue'

// State global (singleton): status buka/tutup modal & resep yang sedang dipilih
const isOpen = ref(false)
const selectedRecipe = ref(null)

export function useBookmarkModal() {
  // Membuka modal dan mengirim objek resep yang diklik pengguna
  const openBookmarkModal = (recipe) => {
    if (!recipe) return
    selectedRecipe.value = recipe
    isOpen.value = true
  }

  // Menutup modal
  const closeBookmarkModal = () => {
    isOpen.value = false
  }

  return {
    isOpen,
    selectedRecipe,
    openBookmarkModal,
    closeBookmarkModal
  }
}
