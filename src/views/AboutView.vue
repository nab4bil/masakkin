<script setup>
/**
 * Halaman 6/6: AboutView (Route: `/tentang` - Tentang masakkin).
 * - [SYARAT TUBES - Routing & Asset Visual / RUBRIK UAS - Konsep UI/UX]:
 *   Menjelaskan latar belakang proyek pelestarian kuliner Nusantara, 3 pilar nilai dengan ikon SVG kustom (tanpa emoji),
 *   statistik dinamis (`categories.length` daerah & `recipes.length` resep), serta contoh resep lintas pulau.
 * - [SYARAT TUBES - Layout & Responsif]: Menggunakan Grid 12 kolom (7+5) di desktop yang menumpuk rapi di mobile.
 */
import PageHeader from '../components/PageHeader.vue'
import RelatedRecipesSection from '../components/RelatedRecipesSection.vue'
import { recipes, categories } from '../data/recipes'

// Ambil perwakilan resep dari seluruh wilayah kepulauan (maksimal 8 kartu) untuk section bawah
const sampleRecipes = categories
  .flatMap(cat => recipes.filter(r => r.region === cat.name).slice(0, 2))
  .slice(0, 8)

// 3 pilar keunggulan masakkin (angka daerah dan jumlah resep diambil dinamis dari data)
const valuePillars = [
  {
    type: 'authentic',
    title: 'Resep Autentik',
    desc: 'Menjaga keaslian racikan bumbu dan teknik memasak tradisional dari daerah asalnya.'
  },
  {
    type: 'region',
    title: 'Terstruktur Per Daerah',
    desc: `Dikelompokkan ke dalam ${categories.length} daerah kepulauan dengan total ${recipes.length} resep Nusantara.`
  },
  {
    type: 'bookmark',
    title: 'Simpan Favorit Lokal',
    desc: 'Catat dan simpan resep favorit langsung di peramban tanpa perlu registrasi akun.'
  }
]
</script>

<template>
  <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-10">
    <PageHeader
      title="Tentang masakkin"
      subtitle="Inisiatif digitalisasi resep masakan tradisional Nusantara agar warisan kuliner leluhur tidak pudar tergerus zaman."
    />

    <!-- 2-Column Editorial Split -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div class="lg:col-span-7 bg-[#FFD5BE] rounded-2xl p-6 sm:p-10 flex flex-col justify-center space-y-4 shadow-xs">
        <h2 class="font-display text-2xl sm:text-3xl font-black text-[#7C3F1D] leading-snug">
          Kenapa Situs Ini Dibuat?
        </h2>
        <p class="text-sm sm:text-base text-[#7C3F1D]/90 leading-relaxed">
          Indonesia memiliki lebih dari 5.000 ragam kuliner khas dari Sabang sampai Merauke. Sayangnya, banyak generasi muda yang kini lebih akrab dengan makanan instan dan kuliner luar negeri karena resep tradisional kerap hanya diwariskan secara lisan, minim dokumentasi terstruktur, atau terkesan rumit untuk dicoba.
        </p>
        <p class="text-sm sm:text-base text-[#7C3F1D]/90 leading-relaxed">
          <strong>masakkin</strong> hadir sebagai katalog resep Nusantara dengan tampilan visual yang bersih, terkelompok per pulau, dan ramah pemula—agar warisan cita rasa leluhur tetap hidup di dapur masa kini.
        </p>
      </div>

      <div class="lg:col-span-5 flex flex-col justify-between gap-4">
        <div
          v-for="pillar in valuePillars"
          :key="pillar.title"
          class="flex-1 bg-[#FFD5BE]/25 border border-[#FFD5BE] rounded-2xl p-5 flex items-start gap-4 shadow-2xs"
        >
          <div class="w-11 h-11 rounded-xl bg-[#FFD5BE] text-[#7C3F1D] flex items-center justify-center shrink-0">
            <svg v-if="pillar.type === 'authentic'" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <svg v-else-if="pillar.type === 'region'" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </div>
          <div class="space-y-1">
            <h3 class="font-display text-base font-extrabold text-[#7C3F1D]">
              {{ pillar.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#7C3F1D]/85 leading-relaxed">
              {{ pillar.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <RelatedRecipesSection :recipes="sampleRecipes" />
  </div>
</template>
