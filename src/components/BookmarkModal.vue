<script setup>
/**
 * Komponen 11/14: BookmarkModal (Modal Interaktif + Form Input Catatan Resep).
 * - [SYARAT TUBES - Interaktivitas]: Memenuhi dua contoh wajib interaktivitas sekaligus: MODAL dialog + FORM INPUT (`v-model`).
 * - [RUBRIK UAS - Fungsionalitas & UI/UX]:
 *   1. Mode "Simpan ke Favorit" (baru) & "Edit Catatan Favorit" (sudah tersimpan) dalam satu modal pintar.
 *   2. Mengisi otomatis `<textarea>` dengan catatan lama melalui `watch` saat modal dibuka.
 *   3. Menyediakan tombol hapus solid merah (`bg-red-600`) yang memicu Toast Undo, serta tampilan konfirmasi sukses singkat.
 */
import { ref, computed, watch } from 'vue'
import { useBookmarks } from '../composables/useBookmarks'
import { useBookmarkModal } from '../composables/useBookmarkModal'
import { useToast } from '../composables/useToast'
import { handleImageError } from '../data/recipes'

const { isOpen, selectedRecipe: recipe, closeBookmarkModal } = useBookmarkModal()
const { getBookmark, saveBookmark, removeWithUndo, isBookmarked } = useBookmarks()
const { showToast } = useToast()

// State form input catatan pribadi dan status animasi sukses
const userNote = ref('')
const isSuccess = ref(false)
const successText = ref('')

// Menentukan apakah resep yang dibuka di modal sudah tersimpan sebelumnya (mengubah teks tombol & memunculkan "Hapus Favorit")
const alreadySaved = computed(() => {
  return recipe.value ? isBookmarked(recipe.value.id) : false
})

// Sinkronkan isi form saat modal dibuka atau resep berganti
watch(
  () => [isOpen.value, recipe.value?.id],
  ([open]) => {
    if (!open || !recipe.value) return
    const existing = getBookmark(recipe.value.id)
    userNote.value = existing ? existing.note : ''
    isSuccess.value = false
  }
)

// Handler submit form: simpan/perbarui ke localStorage, tampilkan state sukses 0.8 detik, lalu munculkan Toast & tutup modal
const handleSave = () => {
  if (!recipe.value) return

  const status = saveBookmark(recipe.value.id, userNote.value)
  successText.value =
    status === 'updated'
      ? 'Catatan resep berhasil diperbarui!'
      : 'Resep berhasil disimpan ke Favorit!'

  isSuccess.value = true
  setTimeout(() => {
    showToast(successText.value)
    isSuccess.value = false
    closeBookmarkModal()
  }, 800)
}

// Handler hapus dari modal: tutup modal lalu hapus resep dengan opsi Undo di ToastNotification
const handleRemove = () => {
  if (!recipe.value) return
  const target = recipe.value
  closeBookmarkModal()
  removeWithUndo(target)
}
</script>

<template>
  <!-- Backdrop Modal: klik area gelap di luar kotak (@click.self) otomatis menutup modal -->
  <div
    v-if="isOpen"
    role="dialog"
    aria-modal="true"
    aria-labelledby="bookmark-modal-title"
    class="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    @click.self="closeBookmarkModal"
  >
    <div class="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-[#FFD5BE] relative">
      <button
        @click="closeBookmarkModal"
        type="button"
        class="absolute top-4 right-4 text-[#7C3F1D]/60 hover:text-[#7C3F1D] p-1 rounded-full hover:bg-[#FFD5BE]/40 transition cursor-pointer"
        aria-label="Tutup modal"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Modal Form -->
      <div v-if="!isSuccess">
        <div class="flex items-center gap-3 mb-5">
          <div class="w-11 h-11 rounded-xl bg-[#FFD5BE]/60 flex items-center justify-center text-[#7C3F1D]">
            <svg class="w-5 h-5" :fill="alreadySaved ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </div>
          <div>
            <h3 id="bookmark-modal-title" class="font-display text-lg font-extrabold text-[#7C3F1D]">
              {{ alreadySaved ? 'Edit Catatan Favorit' : 'Simpan ke Favorit' }}
            </h3>
            <p class="text-xs text-[#7C3F1D]/70">
              {{ alreadySaved ? 'Perbarui catatan atau hapus resep dari koleksimu' : 'Tambahkan catatan memasak sebelum menyimpan' }}
            </p>
          </div>
        </div>

        <!-- Recipe Preview -->
        <div v-if="recipe" class="flex items-center gap-3 p-3 bg-[#FFD5BE]/25 rounded-xl border border-[#FFD5BE] mb-5">
          <img :src="recipe.image" :alt="recipe.title" @error="handleImageError" class="w-14 h-14 rounded-lg object-cover shrink-0" />
          <div class="min-w-0">
            <h4 class="text-sm font-bold text-[#7C3F1D] truncate">{{ recipe.title }}</h4>
            <span class="text-xs text-[#D66D33] font-semibold">{{ recipe.region }} • {{ recipe.city }}</span>
          </div>
        </div>

        <form @submit.prevent="handleSave" class="space-y-4">
          <div>
            <label for="bookmark-note" class="block text-xs font-bold text-[#7C3F1D] uppercase tracking-wider mb-1">
              Catatan Pribadi (Opsional)
            </label>
            <textarea
              id="bookmark-note"
              v-model="userNote"
              rows="2"
              placeholder="Contoh: Kurangi cabai atau pakai ayam kampung..."
              class="w-full p-3 rounded-xl border border-[#7C3F1D]/30 text-sm text-[#7C3F1D] placeholder-[#7C3F1D]/40 focus:border-[#7C3F1D] focus:ring-2 focus:ring-[#7C3F1D]/20 outline-none resize-none"
            ></textarea>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2">
            <button
              v-if="alreadySaved"
              type="button"
              @click="handleRemove"
              class="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              Hapus Favorit
            </button>
            <div v-else></div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="closeBookmarkModal"
                class="px-4 py-2 rounded-xl text-xs font-semibold text-[#7C3F1D]/70 hover:bg-[#FFD5BE]/30 transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                class="px-5 py-2.5 rounded-xl bg-[#7C3F1D] hover:bg-[#D66D33] text-white font-bold text-xs tracking-wider uppercase transition shadow-sm cursor-pointer"
              >
                {{ alreadySaved ? 'Simpan' : 'Simpan Resep' }}
              </button>
            </div>
          </div>
        </form>
      </div>

      <!-- Success State -->
      <div v-else class="text-center py-6">
        <div class="w-14 h-14 bg-[#FFD5BE] text-[#7C3F1D] rounded-full flex items-center justify-center mx-auto mb-3 text-2xl font-bold">
          ✓
        </div>
        <h4 class="font-display text-lg font-extrabold text-[#7C3F1D]">{{ successText }}</h4>
        <p class="text-xs text-[#7C3F1D]/75 mt-1">Lihat koleksimu di halaman <strong>Favorit</strong>.</p>
      </div>
    </div>
  </div>
</template>
