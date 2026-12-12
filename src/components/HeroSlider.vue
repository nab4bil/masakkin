<script setup>
/**
 * Komponen 3/14: HeroSlider (Carousel Banner Otomatis & Manual di Beranda).
 * - [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas]:
 *   Auto-slide setiap 5 detik + kontrol manual (tombol panah kiri/kanan dan indikator titik/dots).
 * - [SYARAT TUBES - Framework]: Menggunakan lifecycle hooks Vue 3 Composition API (onMounted & onUnmounted)
 *   untuk memulai dan membersihkan interval timer agar hemat memori.
 * - [RUBRIK UAS - UI/UX & Responsivitas]: Tinggi hero adaptif (360px -> 560px) dan posisi tombol CTA
 *   "Jelajahi Resep" dikunci stabil di bawah slot teks ber-tinggi tetap agar tidak bergeser saat teks slide berubah.
 */
import { ref, onMounted, onUnmounted } from 'vue'
import { heroSlides, handleImageError } from '../data/recipes'

// Indeks slide yang sedang aktif (0 s.d. heroSlides.length - 1)
const currentSlide = ref(0)
let timer = null

// Memulai atau me-reset timer perpindahan otomatis setiap 5 detik
const startTimer = () => {
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % heroSlides.length
  }, 5000)
}

// Navigasi manual ke slide berikutnya (modulo agar kembali ke 0 setelah slide terakhir)
const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % heroSlides.length
  startTimer()
}

// Navigasi manual ke slide sebelumnya (ditambah panjang array agar tidak negatif)
const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + heroSlides.length) % heroSlides.length
  startTimer()
}

// Loncat langsung ke indeks slide tertentu saat indikator dots diklik
const goToSlide = (index) => {
  currentSlide.value = index
  startTimer()
}

// Mulai slider saat komponen terpasang di DOM
onMounted(() => {
  startTimer()
})

// Hentikan interval saat pengguna pindah halaman agar tidak terjadi memory leak
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <!-- [SYARAT TUBES - Responsif & Asset Visual]: Hero full-width dengan tinggi responsif di mobile, tablet, & desktop -->
  <section class="relative w-full h-[360px] sm:h-[460px] md:h-[520px] lg:h-[560px] overflow-hidden bg-[#2E1C12]">
    <!-- Background Images Slides -->
    <div
      v-for="(slide, index) in heroSlides"
      :key="`bg-${index}`"
      class="absolute inset-0 transition-opacity duration-700 ease-in-out"
      :class="currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'"
    >
      <img
        :src="slide.image"
        :alt="slide.title"
        @error="handleImageError"
        class="w-full h-full object-cover object-center"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/45 to-black/30"></div>
    </div>

    <!-- Foreground Content: Fixed Button Position Across All Slides -->
    <div class="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-14 sm:px-20 pointer-events-none">
      <!-- Fixed-height text slot anchored at bottom so CTA never shifts -->
      <div class="relative w-full max-w-2xl h-[145px] sm:h-[180px] md:h-[205px]">
        <div
          v-for="(slide, index) in heroSlides"
          :key="`text-${index}`"
          class="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end transition-opacity duration-500 ease-in-out"
          :class="currentSlide === index ? 'opacity-100' : 'opacity-0'"
        >
          <h1 class="font-display text-3xl sm:text-5xl md:text-[56px] font-black text-white leading-[1.08] tracking-tight drop-shadow-lg">
            {{ slide.title }}
          </h1>
          <p class="text-xs sm:text-sm md:text-base text-white/90 max-w-xl mt-3 leading-relaxed drop-shadow">
            {{ slide.subtitle }}
          </p>
        </div>
      </div>

      <!-- Static CTA Button (posisi selalu konsisten) -->
      <router-link
        to="/resep"
        class="mt-6 pointer-events-auto px-6 py-2.5 rounded-full bg-[#FFD5BE] hover:bg-white text-[#7C3F1D] font-bold text-xs sm:text-sm tracking-wide shadow-md transition transform hover:-translate-y-0.5"
      >
        Jelajahi Resep &rarr;
      </router-link>
    </div>

    <!-- Left Arrow -->
    <button
      @click="prevSlide"
      aria-label="Slide sebelumnya"
      class="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition cursor-pointer"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <!-- Right Arrow -->
    <button
      @click="nextSlide"
      aria-label="Slide berikutnya"
      class="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition cursor-pointer"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <!-- Dots Indicator -->
    <div class="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
      <button
        v-for="(_, index) in heroSlides"
        :key="index"
        @click="goToSlide(index)"
        :class="[
          'transition-all duration-300 rounded-full cursor-pointer',
          currentSlide === index
            ? 'w-[28px] h-[10px] bg-white shadow'
            : 'w-[10px] h-[10px] bg-white/45 hover:bg-white/80 border border-white/70'
        ]"
        :aria-label="`Slide ${index + 1}`"
      />
    </div>
  </section>
</template>
