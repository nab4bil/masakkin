<script setup>
import RecipeCard from './RecipeCard.vue'

defineProps({
  title: {
    type: String,
    default: 'Temukan Resep Lainnya'
  },
  recipes: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section class="pt-6">
    <h2 class="text-xl sm:text-2xl font-bold text-[#7C3F1D] mb-5">
      {{ title }}
    </h2>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
      <RecipeCard
        v-for="recipe in recipes"
        :key="recipe.id"
        :recipe="recipe"
      />
    </div>
  </section>
</template>
