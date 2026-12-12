<script setup>
/**
 * Komponen 14/14: ToastNotification (Notifikasi Umpan Balik + Aksi Undo Global).
 * - [SYARAT TUBES - Interaktivitas / RUBRIK UAS - Fungsionalitas & UI/UX]:
 *   Muncul melayang di pojok kanan bawah (penuh di mobile) dengan animasi transisi Vue `<transition>`
 *   dan mendukung tombol "Urungkan" (Undo) saat pengguna menghapus resep favorit.
 */
import { useToast } from '../composables/useToast'

const { visible, message, actionLabel, hideToast, triggerAction } = useToast()
</script>

<template>
  <transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="translate-y-4 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-4 opacity-0"
  >
    <div
      v-if="visible"
      role="status"
      aria-live="polite"
      class="fixed bottom-5 right-5 left-5 sm:left-auto z-50 max-w-sm bg-[#7C3F1D] text-white px-4 py-3 rounded-xl shadow-xl border border-[#FFD5BE]/40 flex items-center justify-between gap-4"
    >
      <span class="text-xs sm:text-sm font-medium leading-snug">
        {{ message }}
      </span>

      <div class="flex items-center gap-2 shrink-0">
        <button
          v-if="actionLabel"
          @click="triggerAction"
          class="px-3 py-1 rounded-full bg-[#FFD5BE] hover:bg-white text-[#7C3F1D] text-xs font-bold transition cursor-pointer"
        >
          {{ actionLabel }}
        </button>
        <button
          @click="hideToast"
          class="text-white/75 hover:text-white p-1 transition cursor-pointer"
          aria-label="Tutup notifikasi"
        >
          ✕
        </button>
      </div>
    </div>
  </transition>
</template>
