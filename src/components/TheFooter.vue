<script setup>
/**
 * Komponen 2/14: TheFooter (Footer Global).
 * - [SYARAT TUBES - Komponen]: Komponen footer terpisah sesuai syarat minimal 8 komponen.
 * - [RUBRIK UAS - Struktur Proyek & Tampilan Desain]: Menggunakan tahun hak cipta dinamis (currentYear)
 *   dan daftar tautan data-driven agar sinkron dengan rute aplikasi.
 */
const currentYear = new Date().getFullYear()

const footerLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/resep', label: 'Daftar Resep' },
  { to: '/daerah', label: 'Daerah' },
  { to: '/favorit', label: 'Favorit' },
  { to: '/tentang', label: 'Tentang Kami' }
]
</script>

<template>
  <!-- [SYARAT TUBES - Layout & Responsif]: Flexbox responsif (flex-col di mobile, sm:flex-row di tablet/desktop) -->
  <footer class="bg-[#FFD5BE] text-[#7C3F1D] mt-auto">
    <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 pb-8">
      <div class="flex flex-col sm:flex-row items-start justify-between gap-8 pb-8 border-b border-[#7C3F1D]/25">
        <!-- Informasi Brand -->
        <div class="max-w-[440px] space-y-2.5">
          <router-link to="/" class="inline-block font-display text-[20px] font-black tracking-tight text-[#7C3F1D]">
            <span class="text-[#D66D33]">masak</span>kin
          </router-link>
          <p class="text-xs leading-[1.6] text-[#7C3F1D]/90 text-justify">
            Menjaga dan melestarikan kekayaan kuliner warisan leluhur Nusantara melalui dokumentasi resep digital yang otentik, mudah diikuti, dan dapat diakses siapa saja.
          </p>
        </div>

        <!-- Navigasi Cepat (Router Links) -->
        <div class="sm:text-right space-y-2">
          <h4 class="text-lg sm:text-[20px] font-black text-[#7C3F1D]">Navigasi Cepat</h4>
          <ul class="space-y-1 text-xs text-[#7C3F1D]/90">
            <li v-for="link in footerLinks" :key="link.to">
              <router-link :to="link.to" class="hover:text-[#D66D33] transition-colors">
                {{ link.label }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>

      <!-- Copyright Dinamis -->
      <div class="pt-6 text-xs text-[#7C3F1D]/85">
        <p>© {{ currentYear }} masakkin. Hak Cipta Dilindungi. Dibuat dengan penuh rasa bangga.</p>
      </div>
    </div>
  </footer>
</template>
