import { ref, computed } from 'vue'
import { useToast } from './useToast'

const STORAGE_KEY = 'masakkin_saved_recipes'

const readStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed)
      ? parsed.filter(item => item && typeof item === 'object' && typeof item.id === 'string')
      : []
  } catch {
    return []
  }
}

const writeStorage = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

const savedItems = ref(readStorage())

/**
 * Reactive bookmark store backed by browser localStorage.
 */
export function useBookmarks() {
  const { showToast } = useToast()

  const getBookmark = (recipeId) => {
    return savedItems.value.find(item => item.id === recipeId) || null
  }

  const saveBookmark = (recipeId, note = '') => {
    const cleanNote = note.trim()
    const existingIndex = savedItems.value.findIndex(item => item.id === recipeId)

    if (existingIndex !== -1) {
      savedItems.value[existingIndex] = {
        ...savedItems.value[existingIndex],
        note: cleanNote
      }
      writeStorage(savedItems.value)
      return 'updated'
    }

    savedItems.value.push({
      id: recipeId,
      note: cleanNote,
      savedAt: new Date().toLocaleDateString('id-ID')
    })
    writeStorage(savedItems.value)
    return 'added'
  }

  const removeBookmark = (recipeId) => {
    const removed = getBookmark(recipeId)
    savedItems.value = savedItems.value.filter(item => item.id !== recipeId)
    writeStorage(savedItems.value)
    return removed
  }

  const restoreBookmark = (item) => {
    if (!item || savedItems.value.some(existing => existing.id === item.id)) return
    savedItems.value.push(item)
    writeStorage(savedItems.value)
  }

  const removeWithUndo = (recipe) => {
    if (!recipe) return
    const removed = removeBookmark(recipe.id)
    if (!removed) return

    showToast(`"${recipe.title}" dihapus dari favorit`, {
      actionLabel: 'Urungkan',
      onAction: () => {
        restoreBookmark(removed)
        showToast(`"${recipe.title}" dikembalikan ke favorit`)
      }
    })
  }

  const isBookmarked = (recipeId) => {
    return savedItems.value.some(item => item.id === recipeId)
  }

  const savedCount = computed(() => savedItems.value.length)

  return {
    savedItems,
    savedCount,
    getBookmark,
    saveBookmark,
    removeBookmark,
    restoreBookmark,
    removeWithUndo,
    isBookmarked
  }
}
