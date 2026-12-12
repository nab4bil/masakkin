/**
 * Composable useToast (Controller Global untuk Notifikasi Toast + Aksi Undo).
 * - [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas & UI/UX]:
 *   Memberikan umpan balik visual singkat (4 detik) setiap kali pengguna menyimpan, mengedit,
 *   atau menghapus resep favorit, lengkap dengan dukungan tombol aksi seperti "Urungkan".
 */
import { ref } from 'vue'

// State global toast
const visible = ref(false)
const message = ref('')
const actionLabel = ref('')
let actionCallback = null
let hideTimer = null

export function useToast() {
  // Menyembunyikan toast dan membersihkan timer agar tidak terjadi kebocoran timer
  const hideToast = () => {
    visible.value = false
    if (hideTimer) {
      clearTimeout(hideTimer)
      hideTimer = null
    }
  }

  // Menampilkan toast dengan pesan teks dan opsi tombol aksi (actionLabel, onAction, duration)
  const showToast = (text, options = {}) => {
    if (hideTimer) clearTimeout(hideTimer)

    message.value = text
    actionLabel.value = options.actionLabel || ''
    actionCallback = options.onAction || null
    visible.value = true

    const duration = options.duration || 4000
    hideTimer = setTimeout(() => {
      visible.value = false
    }, duration)
  }

  // Menjalankan callback aksi (misalnya memulihkan favorit saat klik "Urungkan") lalu menutup toast
  const triggerAction = () => {
    if (typeof actionCallback === 'function') {
      actionCallback()
    }
    hideToast()
  }

  return {
    visible,
    message,
    actionLabel,
    showToast,
    hideToast,
    triggerAction
  }
}
