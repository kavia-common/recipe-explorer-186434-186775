<template>
  <section>
    <NuxtLink to="/" class="btn btn-outline mb-4">← Back</NuxtLink>

    <div v-if="pending">
      <SkeletonDetail />
    </div>

    <div v-else-if="error">
      <div class="card p-4">
        <p class="text-ui-error">Failed to load recipe.</p>
        <button class="btn btn-outline mt-4" @click="reload">Retry</button>
      </div>
    </div>

    <div v-else class="space-y-4">
      <div class="rounded-lg overflow-hidden">
        <img :src="recipe.image" :alt="recipe.title" class="w-full" style="aspect-ratio:16/9; object-fit: cover;">
      </div>
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-lg font-semibold">{{ recipe.title }}</h1>
          <div class="mt-2 flex flex-wrap gap-2">
            <TagPill v-for="(t, idx) in recipe.tags" :key="idx" :label="t" />
          </div>
        </div>
        <div class="text-sm text-ui-muted">
          ★★★★☆ 4.5
        </div>
      </div>

      <div class="grid gap-4 grid-cols-1 sm:grid-cols-2">
        <div class="card p-4">
          <h2 class="font-semibold mb-2">Ingredients</h2>
          <ul class="text-sm">
            <li v-for="(ing, idx) in recipe.ingredients" :key="idx">- {{ ing }}</li>
          </ul>
        </div>
        <div class="card p-4">
          <h2 class="font-semibold mb-2">Steps</h2>
          <ol class="text-sm" style="list-style: decimal inside;">
            <li v-for="(step, idx) in recipe.steps" :key="idx" class="mb-2">{{ step }}</li>
          </ol>
        </div>
      </div>

      <div>
        <button class="btn btn-primary">Save Recipe</button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Recipe } from '~/composables/useRecipes'
import { useRecipes } from '~/composables/useRecipes'

useHead({ title: 'Recipe - Details' })

const route = useRoute()
const { getRecipeById } = useRecipes()

const pending = ref(true)
const error = ref<Error | null>(null)
const recipe = ref<Recipe>({ id: '', title: '', description: '', image: '', tags: [], ingredients: [], steps: [] })

async function load() {
  const id = route.params.id as string
  pending.value = true
  error.value = null
  try {
    recipe.value = await getRecipeById(id)
  } catch (e: any) {
    error.value = e
  } finally {
    pending.value = false
  }
}
function reload() { load() }

onMounted(load)
watch(() => route.params.id, () => load())
</script>

<style scoped>
.space-y-4 > * + * { margin-top: 1rem; }
.mb-2 { margin-bottom: .5rem; }
.mb-4 { margin-bottom: 1rem; }
.gap-2 { gap: .5rem; }
</style>
