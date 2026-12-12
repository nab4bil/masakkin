<script setup>
/**
 * Root Component (kerangka utama seluruh aplikasi SPA).
 * - [SYARAT TUBES - Framework]: Menggunakan Vue 3 Composition API (<script setup>).
 * - [SYARAT TUBES - Komponen]: Memasang komponen global yang selalu hadir di semua halaman
 *   (TheNavbar sebagai header, TheFooter sebagai footer, BookmarkModal & ToastNotification sebagai overlay interaktif).
 */
import TheNavbar from './components/TheNavbar.vue'
import TheFooter from './components/TheFooter.vue'
import BookmarkModal from './components/BookmarkModal.vue'
import ToastNotification from './components/ToastNotification.vue'
</script>

<template>
  <!-- [SYARAT TUBES - Layout]: Menggunakan Tailwind Flexbox vertikal (min-h-screen flex flex-col), tanpa <table> -->
  <div class="min-h-screen flex flex-col bg-white text-[#7C3F1D] selection:bg-[#FFD5BE] selection:text-[#7C3F1D]">
    <!-- Header / Navigasi Utama (sticky di atas semua halaman) -->
    <TheNavbar />

    <!-- [SYARAT TUBES - Routing / RUBRIK UAS - Struktur Proyek & Routing]:
         Area dinamis tempat Vue Router merender View sesuai URL aktif, disertai transisi fade halus -->
    <main class="flex-grow">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Footer global (menempel di bawah berkat flex-grow pada <main>) -->
    <TheFooter />

    <!-- [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas]:
         Modal Bookmark & Notifikasi Toast dipasang di root agar bisa dipanggil dari halaman mana pun -->
    <BookmarkModal />
    <ToastNotification />
  </div>
</template>

<style>
/* Transisi halus saat berpindah halaman (route) */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
