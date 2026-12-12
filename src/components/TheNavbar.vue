<script setup>
/**
 * Komponen 1/14: TheNavbar (Header & Navigasi Global).
 * - [SYARAT TUBES - Komponen & Navigasi]: Komponen header terpisah yang berfungsi penuh untuk berpindah antar-halaman via <router-link>.
 * - [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas]: Memiliki form input pencarian global yang live-sync dengan query URL (?q=).
 * - [SYARAT TUBES - Responsif / RUBRIK UAS - Responsivitas]: Layout berubah otomatis antara desktop (search bar + nav horizontal)
 *   dan mobile (ikon favorit + tombol hamburger dropdown).
 */
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookmarks } from '../composables/useBookmarks'

const route = useRoute()
const router = useRouter()
// State buka/tutup menu dropdown pada layar mobile (< md)
const isMobileMenuOpen = ref(false)
// State teks pencarian yang disinkronkan antara desktop & mobile input
const searchQuery = ref('')
// Mengambil jumlah favorit reaktif untuk badge angka di menu "Favorit"
const { savedCount } = useBookmarks()

// Data-driven navigation links agar tidak terjadi duplikasi markup antara menu desktop & mobile
const navLinks = [
  { to: '/resep', label: 'Resep', mobileLabel: 'Resep' },
  { to: '/daerah', label: 'Daerah', mobileLabel: 'Daerah' },
  { to: '/favorit', label: 'Favorit', mobileLabel: 'Favorit', showBadge: true },
  { to: '/tentang', label: 'Tentang kami', mobileLabel: 'Tentang kami' }
]

// Sinkronkan input Navbar dengan query ?q= saat navigasi atau saat filter di-reset dari halaman Katalog
watch(
  () => route.query.q,
  (q) => {
    const nextQ = q ? String(q) : ''
    if (nextQ !== searchQuery.value.trim()) {
      searchQuery.value = nextQ
    }
  },
  { immediate: true }
)

// Jika pengguna sedang berada di halaman /resep, perbarui URL query ?q= secara real-time (tanpa menambah riwayat back)
const syncCatalogQuery = (value) => {
  if (route.path !== '/resep') return
  const nextQuery = { ...route.query }
  if (value.trim()) {
    nextQuery.q = value.trim()
  } else {
    delete nextQuery.q
  }
  router.replace({ path: '/resep', query: nextQuery })
}

// Event handler saat mengetik di kotak pencarian
const handleInput = (event) => {
  const val = event.target.value
  searchQuery.value = val
  syncCatalogQuery(val)
}

// Menghapus isi pencarian (tombol ✕) sekaligus membersihkan filter ?q= jika sedang di /resep
const clearSearch = () => {
  searchQuery.value = ''
  syncCatalogQuery('')
}

// Event handler saat form di-submit (Enter / klik ikon kaca pembesar): arahkan ke /resep?q=...
const handleSearch = () => {
  const query = searchQuery.value.trim()
  const nextQuery = route.path === '/resep' ? { ...route.query } : {}

  if (query) {
    nextQuery.q = query
  } else {
    delete nextQuery.q
  }

  router.push({ path: '/resep', query: nextQuery })
  isMobileMenuOpen.value = false
}
</script>

<template>
  <!-- [SYARAT TUBES - Navigasi & Responsif / RUBRIK UAS - Tampilan Desain]:
       Header sticky berwarna peach hangat (#FFD5BE) yang selalu mudah dijangkau saat menggulir -->
  <header class="sticky top-0 z-40 bg-[#FFD5BE] border-b border-[#7C3F1D]/25">
    <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
      <div class="flex items-center justify-between h-20 md:h-[96px] gap-4 lg:gap-6">
        <!-- Logo -->
        <router-link to="/" class="flex items-center shrink-0">
          <span class="font-display text-xl sm:text-2xl font-black tracking-tight text-[#7C3F1D]">
            <span class="text-[#D66D33]">masak</span>kin
          </span>
        </router-link>

        <!-- [SYARAT TUBES - Interaktivitas & Responsif]: Form Pencarian Desktop (muncul mulai breakpoint md:) -->
        <form @submit.prevent="handleSearch" class="hidden md:flex items-center relative md:w-52 lg:w-[440px] xl:w-[540px]">
          <input
            :value="searchQuery"
            @input="handleInput"
            type="text"
            placeholder="cari resep..."
            aria-label="Cari resep"
            class="w-full h-[38px] pl-5 pr-16 rounded-full border border-[#7C3F1D] bg-white/45 focus:bg-white/80 focus:outline-none focus:ring-2 focus:ring-[#7C3F1D]/30 text-sm lg:text-base font-medium text-[#7C3F1D] placeholder-[#7C3F1D]/40 transition"
          />
          <button
            v-if="searchQuery"
            @click="clearSearch"
            type="button"
            aria-label="Hapus pencarian"
            class="absolute right-10 text-xs font-bold text-[#7C3F1D]/60 hover:text-[#7C3F1D] px-1.5 cursor-pointer"
          >
            ✕
          </button>
          <button
            type="submit"
            aria-label="Jalankan pencarian"
            class="absolute right-4 text-[#7C3F1D] hover:text-[#D66D33] transition-colors cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </form>

        <!-- [SYARAT TUBES - Navigasi]: Tautan Navigasi Desktop dengan indikator active-class & badge favorit reaktif -->
        <nav class="hidden md:flex items-center gap-4 lg:gap-[26px]" aria-label="Navigasi utama">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-sm lg:text-[18px] font-medium text-[#7C3F1D] hover:text-[#D66D33] transition-colors flex items-center gap-1.5 whitespace-nowrap"
            active-class="font-bold underline underline-offset-4"
          >
            <span>{{ link.label }}</span>
            <span
              v-if="link.showBadge && savedCount > 0"
              class="px-1.5 py-0.5 rounded-full text-[11px] font-bold bg-[#7C3F1D] text-white leading-none"
            >
              {{ savedCount }}
            </span>
          </router-link>
        </nav>

        <!-- [SYARAT TUBES - Responsif / RUBRIK UAS - Responsivitas]: Aksi Mobile (ikon Favorit + tombol Hamburger) -->
        <div class="flex items-center md:hidden gap-2">
          <router-link to="/favorit" class="relative p-2 text-[#7C3F1D]" aria-label="Favorit">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <span
              v-if="savedCount > 0"
              class="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#7C3F1D] text-white text-[9px] font-bold flex items-center justify-center"
            >
              {{ savedCount }}
            </span>
          </router-link>

          <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            type="button"
            class="p-2 rounded-lg text-[#7C3F1D] hover:bg-[#7C3F1D]/10 transition cursor-pointer"
            aria-label="Toggle Navigation"
            :aria-expanded="isMobileMenuOpen"
          >
            <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <div v-show="isMobileMenuOpen" class="md:hidden py-4 border-t border-[#7C3F1D]/20 space-y-3">
        <form @submit.prevent="handleSearch" class="relative mb-3">
          <input
            :value="searchQuery"
            @input="handleInput"
            type="text"
            placeholder="cari resep..."
            aria-label="Cari resep"
            class="w-full pl-4 pr-14 py-2 rounded-full border border-[#7C3F1D] bg-white/75 text-sm text-[#7C3F1D] placeholder-[#7C3F1D]/40 focus:outline-none"
          />
          <button
            v-if="searchQuery"
            @click="clearSearch"
            type="button"
            aria-label="Hapus pencarian"
            class="absolute right-9 top-2 text-xs font-bold text-[#7C3F1D]/60 px-1"
          >
            ✕
          </button>
          <button type="submit" class="absolute right-3.5 top-2.5 text-[#7C3F1D]" aria-label="Cari">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </form>

        <nav class="flex flex-col space-y-2" aria-label="Navigasi seluler">
          <router-link @click="isMobileMenuOpen = false" to="/" class="py-2 text-base font-medium text-[#7C3F1D]">
            Beranda
          </router-link>
          <router-link
            v-for="link in navLinks"
            :key="`mob-${link.to}`"
            @click="isMobileMenuOpen = false"
            :to="link.to"
            class="py-2 text-base font-medium text-[#7C3F1D] flex items-center justify-between"
          >
            <span>{{ link.mobileLabel }}</span>
            <span v-if="link.showBadge && savedCount > 0" class="px-2 py-0.5 rounded-full text-xs font-bold bg-[#7C3F1D] text-white">
              {{ savedCount }}
            </span>
          </router-link>
        </nav>
      </div>
    </div>
  </header>
</template>
