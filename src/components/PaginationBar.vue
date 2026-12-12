<script setup>
/**
 * Komponen 8/14: PaginationBar (Navigasi Halaman Katalog Resep).
 * - [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas & UI/UX]:
 *   Memecah 240 resep menjadi beberapa halaman (16 resep/halaman) agar tampilan ringan dan mudah dijelajahi.
 *   Otomatis menyisipkan tanda "..." (ellipsis) jika jumlah halaman > 7.
 * - [SYARAT TUBES - Framework]: Menggunakan `computed`, `defineProps`, dan `defineEmits` (Composition API).
 */
import { computed } from 'vue'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true
  },
  totalPages: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['update:currentPage'])

// Menghitung daftar tombol halaman (angka & ellipsis '...') secara reaktif saat currentPage/totalPages berubah
const pageItems = computed(() => {
  const total = props.totalPages
  const current = props.currentPage

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages = [1]

  if (current > 3) {
    pages.push('...')
  }

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (current < total - 2) {
    pages.push('...')
  }

  pages.push(total)
  return pages
})

const goToPage = (page) => {
  if (typeof page !== 'number' || page < 1 || page > props.totalPages || page === props.currentPage) {
    return
  }
  emit('update:currentPage', page)
}
</script>

<template>
  <nav
    v-if="totalPages > 1"
    aria-label="Navigasi halaman resep"
    class="flex flex-wrap items-center justify-center gap-2 pt-4"
  >
    <!-- Prev Button -->
    <button
      @click="goToPage(currentPage - 1)"
      :disabled="currentPage <= 1"
      class="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#7C3F1D]/30 bg-white text-xs font-bold text-[#7C3F1D] hover:bg-[#FFD5BE]/50 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      aria-label="Halaman sebelumnya"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
      <span class="hidden sm:inline">Sebelumnya</span>
    </button>

    <!-- Page Numbers -->
    <template v-for="(item, idx) in pageItems" :key="`page-${idx}-${item}`">
      <span
        v-if="item === '...'"
        class="px-2 py-1 text-xs font-bold text-[#7C3F1D]/60 select-none"
      >
        ...
      </span>
      <button
        v-else
        @click="goToPage(item)"
        :aria-current="currentPage === item ? 'page' : undefined"
        :class="[
          'min-w-[36px] h-9 px-2.5 rounded-full text-xs font-bold transition cursor-pointer border',
          currentPage === item
            ? 'bg-[#7C3F1D] text-white border-[#7C3F1D] shadow-sm'
            : 'bg-white text-[#7C3F1D] border-[#7C3F1D]/25 hover:bg-[#FFD5BE]/50'
        ]"
      >
        {{ item }}
      </button>
    </template>

    <!-- Next Button -->
    <button
      @click="goToPage(currentPage + 1)"
      :disabled="currentPage >= totalPages"
      class="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#7C3F1D]/30 bg-white text-xs font-bold text-[#7C3F1D] hover:bg-[#FFD5BE]/50 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      aria-label="Halaman berikutnya"
    >
      <span class="hidden sm:inline">Berikutnya</span>
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </nav>
</template>
