<script setup>
defineProps({
  selectedRegion: {
    type: String,
    default: 'Semua'
  },
  regions: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update:selectedRegion'])
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-2">
    <button
      v-for="region in regions"
      :key="region"
      @click="emit('update:selectedRegion', region)"
      type="button"
      :class="[
        'px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border',
        selectedRegion === region
          ? 'bg-[#7C3F1D] text-white border-[#7C3F1D] shadow-sm'
          : 'bg-white text-[#7C3F1D] border-[#7C3F1D]/30 hover:bg-[#FFD5BE]/50'
      ]"
    >
      {{ region }}
    </button>
  </div>
</template>
