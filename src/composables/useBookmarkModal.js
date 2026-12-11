import { ref } from 'vue'

const isOpen = ref(false)
const selectedRecipe = ref(null)

/**
 * Shared state controller for the global bookmark modal.
 */
export function useBookmarkModal() {
  const openBookmarkModal = (recipe) => {
    if (!recipe) return
    selectedRecipe.value = recipe
    isOpen.value = true
  }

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
