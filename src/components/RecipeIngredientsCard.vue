<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  recipeId: {
    type: String,
    required: true
  },
  ingredients: {
    type: Array,
    required: true
  },
  pelengkap: {
    type: Array,
    default: () => []
  }
})

const checkedKeys = ref(new Set())

// Reset seluruh checklist setiap kali pengguna berpindah ke resep lain
watch(
  () => props.recipeId,
  () => {
    checkedKeys.value = new Set()
  }
)

const groups = computed(() => {
  const list = [{ id: 'main', label: 'Bahan Utama:', items: props.ingredients }]
  if (props.pelengkap.length > 0) {
    list.push({ id: 'extra', label: 'Pelengkap:', items: props.pelengkap })
  }
  return list
})

const totalCount = computed(() => props.ingredients.length + props.pelengkap.length)
const checkedCount = computed(() => checkedKeys.value.size)

const isChecked = (key) => checkedKeys.value.has(key)

const toggleItem = (key) => {
  const next = new Set(checkedKeys.value)
  if (next.has(key)) {
    next.delete(key)
  } else {
    next.add(key)
  }
  checkedKeys.value = next
}

const resetChecklist = () => {
  checkedKeys.value = new Set()
}
</script>

<template>
  <div class="lg:col-span-5 lg:sticky lg:top-[116px] bg-[#FFD5BE]/20 border border-[#FFD5BE] rounded-2xl p-5 sm:p-6 space-y-5">
    <!-- Header & Progress -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#7C3F1D]/15 pb-3">
      <div>
        <h2 class="font-display text-lg sm:text-xl font-extrabold text-[#7C3F1D]">Bahan & Pelengkap</h2>
        <p class="text-xs text-[#7C3F1D]/70">Klik item untuk menandai bahan yang sudah siap</p>
      </div>
      <div class="flex items-center gap-3 text-xs">
        <span class="px-2.5 py-1 rounded-full bg-white border border-[#FFD5BE] font-bold text-[#7C3F1D]">
          {{ checkedCount }}/{{ totalCount }} siap
        </span>
        <button
          v-if="checkedCount > 0"
          @click="resetChecklist"
          type="button"
          class="font-bold text-[#D66D33] hover:underline cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>

    <!-- Ingredient Groups -->
    <div
      v-for="(group, gIdx) in groups"
      :key="group.id"
      :class="['space-y-2', gIdx > 0 ? 'pt-3 border-t border-[#7C3F1D]/15' : '']"
    >
      <h3 class="text-xs font-bold text-[#7C3F1D] uppercase tracking-wider">{{ group.label }}</h3>
      <ul class="space-y-1.5">
        <li
          v-for="(item, idx) in group.items"
          :key="`${group.id}-${idx}`"
          @click="toggleItem(`${group.id}-${idx}`)"
          class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-white/75 transition cursor-pointer select-none text-sm text-[#7C3F1D]"
          :class="{ 'line-through opacity-55': isChecked(`${group.id}-${idx}`) }"
        >
          <input
            type="checkbox"
            :checked="isChecked(`${group.id}-${idx}`)"
            class="mt-1 rounded text-[#7C3F1D] focus:ring-[#7C3F1D] pointer-events-none"
            :aria-label="`Tandai ${item}`"
          />
          <span>{{ item }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
