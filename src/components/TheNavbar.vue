<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBookmarks } from '../composables/useBookmarks'

const router = useRouter()
const isMobileMenuOpen = ref(false)
const searchQuery = ref('')
const { savedCount } = useBookmarks()

const navLinks = [
  { to: '/resep', label: 'Resep', mobileLabel: 'Resep' },
  { to: '/kategori', label: 'Kategori', mobileLabel: 'Kategori' },
  { to: '/favorit', label: 'Favorit', mobileLabel: 'Favorit', showBadge: true },
  { to: '/tentang', label: 'Tentang kami', mobileLabel: 'Tentang kami' }
]

const handleSearch = () => {
  const query = searchQuery.value.trim()
  if (!query) return
  router.push({ path: '/resep', query: { q: query } })
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-[#FFD5BE] border-b border-[#7C3F1D]/25">
    <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
      <div class="flex items-center justify-between h-20 md:h-[96px] gap-6">
        <!-- Logo -->
        <router-link to="/" class="flex items-center shrink-0">
          <span class="font-display text-xl sm:text-2xl font-black tracking-tight text-[#7C3F1D]">
            <span class="text-[#D66D33]">masak</span>kin
          </span>
        </router-link>

        <!-- Search Bar (Desktop Center) -->
        <form @submit.prevent="handleSearch" class="hidden md:flex items-center relative w-72 lg:w-[460px] xl:w-[540px]">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="cari resep..."
            aria-label="Cari resep"
            class="w-full h-[38px] pl-5 pr-11 rounded-full border border-[#7C3F1D] bg-transparent focus:bg-white/60 focus:outline-none focus:ring-2 focus:ring-[#7C3F1D]/30 text-sm lg:text-base font-medium text-[#7C3F1D] placeholder-[#7C3F1D]/35 transition"
          />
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

        <!-- Desktop Navigation Links -->
        <nav class="hidden md:flex items-center gap-6 lg:gap-[26px]" aria-label="Navigasi utama">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-base lg:text-[18px] font-medium text-[#7C3F1D] hover:text-[#D66D33] transition-colors flex items-center gap-1.5 whitespace-nowrap"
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

        <!-- Mobile Actions -->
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
            v-model="searchQuery"
            type="text"
            placeholder="cari resep..."
            aria-label="Cari resep"
            class="w-full pl-4 pr-10 py-2 rounded-full border border-[#7C3F1D] bg-white/70 text-sm text-[#7C3F1D] placeholder-[#7C3F1D]/40 focus:outline-none"
          />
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
