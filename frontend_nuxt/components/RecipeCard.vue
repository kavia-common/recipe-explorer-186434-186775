<template>
  <article class="card overflow-hidden" @click="goTo" role="button" :aria-label="`View ${recipe.title}`" tabindex="0" @keydown.enter="goTo">
    <div class="relative">
      <img :src="recipe.image" :alt="recipe.title" class="w-full" style="aspect-ratio: 16/9; object-fit: cover;">
    </div>
    <div class="p-4">
      <h3 class="font-semibold text-lg mb-1">{{ recipe.title }}</h3>
      <p class="text-sm text-ui-muted line-clamp-2" style="-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;">
        {{ recipe.description }}
      </p>
      <div class="mt-3 flex flex-wrap gap-2">
        <TagPill v-for="(t, idx) in recipe.tags" :key="idx" :label="t" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Recipe } from '~/composables/useRecipes'

const props = defineProps<{
  recipe: Recipe
}>()

const router = useRouter()
function goTo() {
  router.push(`/recipes/${props.recipe.id}`)
}
</script>
