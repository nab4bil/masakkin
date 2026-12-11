<script setup>
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import CategoryCard from '../components/CategoryCard.vue'
import FilterBar from '../components/FilterBar.vue'
import { categories } from '../data/recipes'

const search = ref('')

const filteredCategories = computed(() => {
  const q = search.value.toLowerCase().trim()
  if (!q) return categories

  return categories.filter(
    cat =>
      cat.name.toLowerCase().includes(q) ||
      cat.tagline.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q)
  )
})
</script>

<template>
  <div class="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-8">
    <PageHeader
      title="Kategorikan Resep Dari Daerah!"
      subtitle="Setiap pulau di kepulauan Indonesia memiliki karakter rempah, cara pengolahan, dan filosofi memasak yang berbeda."
    />

    <FilterBar
      v-model:search="search"
      placeholder="cari daerah..."
    />

    <!-- 5 Kartu Pulau Vertikal -->
    <div v-if="filteredCategories.length > 0" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
      <CategoryCard
        v-for="cat in filteredCategories"
        :key="cat.id"
        :category="cat"
        :show-count="true"
      />
    </div>

    <div v-else class="text-center py-12 space-y-3">
      <p class="text-sm text-[#7C3F1D]/75">
        Daerah "{{ search }}" belum tersedia.
      </p>
      <button
        @click="search = ''"
        type="button"
        class="px-5 py-2 rounded-full bg-[#7C3F1D] text-white text-xs font-bold hover:bg-[#D66D33] transition cursor-pointer"
      >
        Tampilkan Semua Daerah
      </button>
    </div>

    <!-- Karakteristik Cita Rasa Nusantara -->
    <section v-if="filteredCategories.length > 0" class="pt-4 border-t border-[#7C3F1D]/15 space-y-5">
      <div>
        <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#7C3F1D]">
          Karakteristik Cita Rasa Nusantara
        </h2>
        <p class="text-xs sm:text-sm text-[#7C3F1D]/75">
          Kenali perbedaan racikan bumbu dan teknik memasak dari tiap wilayah
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div
          v-for="cat in filteredCategories"
          :key="`info-${cat.id}`"
          class="bg-[#FFD5BE]/25 border border-[#FFD5BE] rounded-2xl p-5 flex flex-col justify-between space-y-4"
        >
          <div class="space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-display text-base font-extrabold text-[#7C3F1D]">{{ cat.name }}</h3>
              <span class="px-2 py-0.5 rounded-full bg-white text-[#7C3F1D] text-[11px] font-bold border border-[#FFD5BE]">
                {{ cat.count }} Resep
              </span>
            </div>
            <p class="text-xs text-[#7C3F1D]/85 leading-relaxed">
              {{ cat.description }}
            </p>
          </div>

          <router-link
            :to="`/resep?region=${encodeURIComponent(cat.name)}`"
            class="inline-flex items-center gap-1 text-xs font-bold text-[#7C3F1D] hover:text-[#D66D33] transition-colors"
          >
            <span>Lihat Resep {{ cat.name }}</span>
            <span>&rarr;</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>
