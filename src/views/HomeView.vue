<script setup>
/**
 * Halaman 1/6: HomeView (Route: `/` - Beranda Utama).
 * - [SYARAT TUBES - Routing & Komponen]: Menggabungkan komponen HeroSlider, FeaturedMenuSection, dan CategoryCard.
 * - [RUBRIK UAS - Tampilan Desain & UI/UX]: Menampilkan 3 section utama secara terstruktur:
 *   1. Hero Slider otomatis/manual dengan slogan Nusantara.
 *   2. "MENU WAJIB COBA!" (1 kartu utama besar + 6 kartu kecil).
 *   3. "Resep Antar Pulau" (3 pulau utama + 1 kartu "Lainnya" dengan panah lingkaran menuju /daerah).
 */
import HeroSlider from '../components/HeroSlider.vue'
import FeaturedMenuSection from '../components/FeaturedMenuSection.vue'
import CategoryCard from '../components/CategoryCard.vue'
import { recipes, categories } from '../data/recipes'

// Menyaring resep unggulan (featured: true): 1 untuk kartu besar kiri, 6 untuk grid kanan
const featuredList = recipes.filter(r => r.featured)
const featuredMain = featuredList[0] || recipes[0]
const featuredGrid = featuredList.slice(1, 7)

// Menghitung total resep & nama pulau sisa (Kalimantan, Bali, Nusa Tenggara) secara dinamis untuk tagline kartu "Lainnya"
const extraRegions = categories.slice(3)
const extraCount = extraRegions.reduce((sum, c) => sum + c.count, 0)
const extraNames = extraRegions.map(c => c.name).join(', ')

// 4 kartu Resep Antar Pulau di Beranda: 3 pulau utama (Jawa, Sulawesi, Sumatera) + kartu "Lainnya" -> /daerah
const homeCategories = [
  categories[0],
  categories[1],
  categories[2],
  {
    id: 'lainnya',
    name: 'Lainnya',
    tagline: `${extraCount} Resep ${extraNames}`,
    image: categories[4].image,
    to: '/daerah',
    isMoreCard: true
  }
]
</script>

<template>
  <div class="pb-12 space-y-10 sm:space-y-12">
    <HeroSlider />

    <FeaturedMenuSection
      :featured="featuredMain"
      :items="featuredGrid"
    />

    <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
      <hr class="border-[#7C3F1D]/20" />
    </div>

    <section class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
      <h2 class="font-display text-2xl sm:text-[32px] font-black text-[#7C3F1D] tracking-tight mb-5">
        Resep Antar Pulau
      </h2>

      <!-- [SYARAT TUBES - Layout & Responsif]: Grid 2 kolom di mobile/tablet, 4 kolom di desktop (lg:grid-cols-4) -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <CategoryCard
          v-for="cat in homeCategories"
          :key="cat.id"
          :category="cat"
        />
      </div>
    </section>
  </div>
</template>
