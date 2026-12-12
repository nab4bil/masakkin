/**
 * Composable useBookmarks (Shared Reactive State + Persistensi localStorage).
 * - [SYARAT TUBES - Framework]: Menggunakan Vue 3 Composition API (ref, computed) sebagai state management ringan.
 * - [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas]: Mengelola simpan, edit catatan, hapus, dan undo resep favorit.
 * - [RUBRIK UAS - UI/UX]: Data disimpan di localStorage browser ('masakkin_saved_recipes') sehingga tetap aman
 *   meski halaman di-refresh, tanpa perlu backend atau registrasi akun.
 */
import { ref, computed } from 'vue'
import { useToast } from './useToast'

const STORAGE_KEY = 'masakkin_saved_recipes'

// Membaca data tersimpan dari localStorage dengan validasi agar data rusak tidak membuat aplikasi crash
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

// Menyimpan array favorit terbaru ke localStorage dalam format JSON
const writeStorage = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Abaikan error kuota storage atau private browsing secara aman
  }
}

// Dideklarasikan di luar fungsi (module-level singleton) agar state reaktif terbagi ke Navbar, Modal, Card, dan Halaman Favorit
const savedItems = ref(readStorage())

export function useBookmarks() {
  const { showToast } = useToast()

  // Mengambil objek bookmark (id, note, savedAt) berdasarkan recipeId
  const getBookmark = (recipeId) => {
    return savedItems.value.find(item => item.id === recipeId) || null
  }

  // Menyimpan resep baru atau memperbarui catatan jika resep sudah ada di daftar favorit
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

  // Menghapus resep dari daftar favorit dan mengembalikan data yang terhapus (untuk fitur Undo)
  const removeBookmark = (recipeId) => {
    const removed = getBookmark(recipeId)
    savedItems.value = savedItems.value.filter(item => item.id !== recipeId)
    writeStorage(savedItems.value)
    return removed
  }

  // Mengembalikan item favorit yang baru saja dihapus saat pengguna menekan tombol "Urungkan"
  const restoreBookmark = (item) => {
    if (!item || savedItems.value.some(existing => existing.id === item.id)) return
    savedItems.value.push(item)
    writeStorage(savedItems.value)
  }

  // [RUBRIK UAS - UI/UX]: Menghapus favorit disertai notifikasi Toast dengan aksi "Urungkan" (mencegah salah klik)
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

  // Mengecek apakah sebuah resep sudah ditandai favorit (mengubah warna/fill ikon BookmarkButton)
  const isBookmarked = (recipeId) => {
    return savedItems.value.some(item => item.id === recipeId)
  }

  // Computed reaktif jumlah resep tersimpan (ditampilkan otomatis pada badge angka di TheNavbar)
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
