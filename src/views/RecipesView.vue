<script setup>
/**
 * Halaman 2/6: RecipesView (Route: `/resep` - Katalog Seluruh 240 Resep Nusantara).
 * - [SYARAT TUBES - Interaktivitas & Routing / RUBRIK UAS - Fungsionalitas]:
 *   1. Membaca query URL `?q=` (dari pencarian global di TheNavbar) dan `?region=` (dari FilterBar / halaman /daerah).
 *   2. Menyaring resep secara reaktif (computed) berdasarkan nama, daerah, kota, deskripsi, dan daftar bahan.
 *   3. Membagi hasil menjadi halaman-halaman (paginasi 16 resep/halaman) serta otomatis kembali ke halaman 1 saat filter berubah (`watch`).
 * - [SYARAT TUBES - Layout & Responsif]: Grid 2 kolom di mobile, 4 kolom di tablet/desktop (`grid-cols-2 md:grid-cols-4`).
 */
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '../components/PageHeader.vue'
import RecipeCard from '../components/RecipeCard.vue'
import FilterBar from '../components/FilterBar.vue'
import PaginationBar from '../components/PaginationBar.vue'
import { recipes, categories } from '../data/recipes'

const route = useRoute()
const router = useRouter()

// Daftar tombol filter daerah (dinamis dari data categories)
const regions = ['Semua', ...categories.map(c => c.name)]

// Single source of truth: kata kunci pencarian & daerah aktif dibaca langsung dari URL query agar bisa di-bookmark/share
const search = computed(() => (route.query.q ? String(route.query.q) : ''))
const selectedRegion = computed(() => (route.query.region ? String(route.query.region) : 'Semua'))

// State paginasi (16 kartu = 4 baris x 4 kolom per halaman di desktop)
const currentPage = ref(1)
const perPage = 16

// Setiap kali kata kunci pencarian atau daerah berubah, reset paginasi ke halaman 1 agar tidak kosong
watch([search, selectedRegion], () => {
  currentPage.value = 1
})

// Memperbarui query ?region= di URL saat pengguna memilih pil daerah di FilterBar
const selectRegion = (region) => {
  const nextQuery = { ...route.query }
  if (region === 'Semua') {
    delete nextQuery.region
  } else {
    nextQuery.region = region
  }
  router.replace({ path: '/resep', query: nextQuery })
}

// Computed utama: menyaring 240 resep secara real-time berdasarkan daerah + kata kunci (judul, daerah, kota, deskripsi, bahan)
const filteredRecipes = computed(() => {
  const query = search.value.toLowerCase().trim()
  const regionFilter = selectedRegion.value.toLowerCase()

  return recipes.filter(recipe => {
    const matchesRegion =
      selectedRegion.value === 'Semua' ||
      recipe.region.toLowerCase() === regionFilter

    if (!matchesRegion) return false
    if (!query) return true

    return (
      recipe.title.toLowerCase().includes(query) ||
      recipe.region.toLowerCase().includes(query) ||
      recipe.city.toLowerCase().includes(query) ||
      recipe.description.toLowerCase().includes(query) ||
      recipe.ingredients.some(ing => ing.toLowerCase().includes(query))
    )
  })
})

// Menghitung jumlah total halaman berdasarkan hasil filter
const totalPages = computed(() => {
  return Math.max(1, Math.ceil(filteredRecipes.value.length / perPage))
})

// Memotong array hasil filter sesuai halaman aktif (slice)
const paginatedRecipes = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredRecipes.value.slice(start, start + perPage)
})

// Penanda apakah sedang ada filter pencarian/daerah aktif (untuk menampilkan tombol "Reset Filter ✕")
const hasActiveFilter = computed(() => {
  return Boolean(search.value.trim()) || selectedRegion.value !== 'Semua'
})

// Teks ringkasan dinamis di atas grid (contoh: "Menampilkan 1-16 dari 40 resep dari Jawa")
const filterSummaryText = computed(() => {
  const total = filteredRecipes.value.length
  if (total === 0) return 'Tidak ada resep yang cocok'

  const startNum = (currentPage.value - 1) * perPage + 1
  const endNum = Math.min(currentPage.value * perPage, total)
  const rangePart = `${startNum}-${endNum} dari ${total}`
  const trimmedSearch = search.value.trim()

  if (trimmedSearch && selectedRegion.value !== 'Semua') {
    return `Menampilkan ${rangePart} resep untuk "${trimmedSearch}" di ${selectedRegion.value}`
  }
  if (trimmedSearch) {
    return `Menampilkan ${rangePart} resep untuk "${trimmedSearch}"`
  }
  if (selectedRegion.value !== 'Semua') {
    return `Menampilkan ${rangePart} resep dari ${selectedRegion.value}`
  }
  return `Menampilkan ${rangePart} resep Nusantara`
})

// Mengubah halaman aktif dan menggulir layar mulus ke atas
const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Menghapus seluruh filter (?q= dan ?region=) sekaligus (Navbar ikut bersih lewat watcher route.query.q)
const resetFilter = () => {
  currentPage.value = 1
  router.replace({ path: '/resep', query: {} })
}
</script>

<template>
  <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-7">
    <PageHeader
      title="Temukan Resep Nusantara Kesukaanmu!"
      subtitle="Temukan racikan autentik dari berbagai pelosok Indonesia. Pilih pulau di bawah atau cari lewat kotak pencarian di atas."
    />

    <!-- Filter Pill Pulau -->
    <FilterBar
      :selected-region="selectedRegion"
      :regions="regions"
      @update:selectedRegion="selectRegion"
    />

    <!-- Active Filter Status Bar -->
    <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#7C3F1D]/80 border-b border-[#7C3F1D]/15 pb-3">
      <span>{{ filterSummaryText }}</span>
      <div class="flex items-center gap-3">
        <span v-if="totalPages > 1" class="text-xs font-semibold text-[#7C3F1D]/70">
          Halaman {{ currentPage }} dari {{ totalPages }}
        </span>
        <button
          v-if="hasActiveFilter"
          @click="resetFilter"
          type="button"
          class="px-3.5 py-1 rounded-full bg-[#FFD5BE]/55 hover:bg-[#FFD5BE] text-[#7C3F1D] text-xs font-bold transition cursor-pointer"
        >
          Reset Filter ✕
        </button>
      </div>
    </div>

    <!-- Grid Resep 4 Kolom -->
    <div v-if="paginatedRecipes.length > 0" class="space-y-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
        <RecipeCard
          v-for="recipe in paginatedRecipes"
          :key="recipe.id"
          :recipe="recipe"
        />
      </div>

      <PaginationBar
        :current-page="currentPage"
        :total-pages="totalPages"
        @update:currentPage="handlePageChange"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-14 rounded-2xl border border-[#7C3F1D]/20 bg-[#FFD5BE]/15 max-w-md mx-auto p-6">
      <div class="w-12 h-12 rounded-full bg-[#FFD5BE] text-[#7C3F1D] flex items-center justify-center mx-auto mb-3">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <h3 class="font-display text-lg font-bold text-[#7C3F1D] mb-1">Resep Tidak Ditemukan</h3>
      <p class="text-xs text-[#7C3F1D]/75 mb-5">
        Tidak ada resep yang cocok dengan kata kunci "{{ search }}" pada kategori {{ selectedRegion }}.
      </p>
      <button
        @click="resetFilter"
        type="button"
        class="px-5 py-2 rounded-full bg-[#7C3F1D] text-white text-xs font-bold hover:bg-[#D66D33] transition cursor-pointer"
      >
        Lihat Semua Resep
      </button>
    </div>
  </div>
</template>
