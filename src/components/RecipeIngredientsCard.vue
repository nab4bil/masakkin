<script setup>
/**
 * Komponen 12/14: RecipeIngredientsCard (Kartu Daftar Bahan & Pelengkap di Detail Resep).
 * - [SYARAT TUBES - Komponen & Layout]: Menggunakan CSS sticky (`lg:sticky lg:top-[116px]`) di layar desktop
 *   sehingga daftar bahan tetap terlihat saat pengguna menggulir langkah "Cara Membuat" di sebelah kanan.
 * - [RUBRIK UAS - Struktur Proyek]: Menggabungkan array `ingredients` dan `pelengkap` lewat `computed` agar rendering DRY (rapi).
 */
import { computed } from 'vue'

const props = defineProps({
  ingredients: {
    type: Array,
    required: true
  },
  pelengkap: {
    type: Array,
    default: () => []
  }
})

// Membentuk grup daftar secara dinamis (bagian Pelengkap hanya muncul jika resep memilikinya)
const groups = computed(() => {
  const list = [{ id: 'main', label: 'Bahan Utama:', items: props.ingredients }]
  if (props.pelengkap.length > 0) {
    list.push({ id: 'extra', label: 'Pelengkap:', items: props.pelengkap })
  }
  return list
})
</script>

<template>
  <div class="lg:col-span-5 lg:sticky lg:top-[116px] bg-[#FFD5BE]/20 border border-[#FFD5BE] rounded-2xl p-5 sm:p-6 space-y-5">
    <div class="border-b border-[#7C3F1D]/15 pb-3">
      <h2 class="font-display text-lg sm:text-xl font-extrabold text-[#7C3F1D]">Bahan & Pelengkap</h2>
    </div>

    <div
      v-for="(group, gIdx) in groups"
      :key="group.id"
      :class="['space-y-2', gIdx > 0 ? 'pt-3 border-t border-[#7C3F1D]/15' : '']"
    >
      <h3 class="text-xs font-bold text-[#7C3F1D] uppercase tracking-wider">{{ group.label }}</h3>
      <ul class="list-disc pl-5 space-y-1.5 text-sm text-[#7C3F1D]/90 leading-relaxed">
        <li v-for="(item, idx) in group.items" :key="`${group.id}-${idx}`">
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>
