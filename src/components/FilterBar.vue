<script setup>
defineProps({
  search: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'cari resep...'
  },
  selectedRegion: {
    type: String,
    default: 'Semua'
  },
  regions: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:search', 'update:selectedRegion'])
</script>

<template>
  <div class="space-y-5">
    <!-- Centered Search Pill -->
    <div class="relative max-w-[480px] mx-auto">
      <input
        :value="search"
        @input="emit('update:search', $event.target.value)"
        type="text"
        :placeholder="placeholder"
        class="w-full h-[42px] pl-5 pr-12 rounded-full border border-[#7C3F1D] bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3F1D]/25 text-sm sm:text-base text-[#7C3F1D] placeholder-[#7C3F1D]/40 transition"
      />
      <button
        v-if="search"
        @click="emit('update:search', '')"
        type="button"
        class="absolute right-10 top-1/2 -translate-y-1/2 text-xs text-[#7C3F1D]/60 hover:text-[#7C3F1D] px-1 cursor-pointer"
        aria-label="Hapus pencarian"
      >
        ✕
      </button>
      <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[#7C3F1D] pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </span>
    </div>

    <!-- Optional Region Filter Pills -->
    <div v-if="regions.length > 0" class="flex flex-wrap items-center justify-center gap-2">
      <button
        v-for="region in regions"
        :key="region"
        @click="emit('update:selectedRegion', region)"
        :class="[
          'px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border',
          selectedRegion === region
            ? 'bg-[#7C3F1D] text-white border-[#7C3F1D] shadow-sm'
            : 'bg-white text-[#7C3F1D] border-[#7C3F1D]/30 hover:bg-[#FFD5BE]/50'
        ]"
      >
        {{ region }}
      </button>
    </div>
  </div>
</template>
