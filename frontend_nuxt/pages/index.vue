<template>
  <section>
    <div class="rounded-lg p-4 mb-4" style="background: linear-gradient(120deg, rgba(59,130,246,0.08), rgba(243,244,246,0.8)); border: 1px solid rgba(0,0,0,.05);">
      <h1 class="text-lg font-semibold mb-2 text-ui-primary">Explore Recipes</h1>
      <p class="text-sm text-ui-muted">Browse featured recipes or search by keywords or tags.</p>
      <div class="mt-4">
        <SearchBar v-model="query" @submit="onSearch"/>
      </div>
    </div>

    <div v-if="pending" class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <SkeletonCard v-for="i in 6" :key="i" />
    </div>

    <div v-else-if="error">
      <div class="card p-4">
        <p class="text-ui-error">Failed to load recipes.</p>
        <button class="btn btn-outline mt-4" @click="reload">Retry</button>
      </div>
    </div>

    <div v-else>
      <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <RecipeCard v-for="r in recipes.items" :key="r.id" :recipe="r" />
      </div>

      <div class="mt-4 flex items-center justify-between">
        <button class="btn btn-outline" :disabled="page<=1" @click="prevPage">Previous</button>
        <div class="text-sm text-ui-muted">
          Page {{ recipes.page }} of {{ Math.max(1, Math.ceil(recipes.total / recipes.pageSize)) }}
        </div>
        <button class="btn btn-outline" :disabled="recipes.page * recipes.pageSize >= recipes.total" @click="nextPage">Next</button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRecipes, type RecipesResponse } from '~/composables/useRecipes'

useHead({
  title: 'Recipe Explorer - Home',
  meta: [{ name: 'description', content: 'Browse delicious recipes with the Recipe Explorer.' }]
})

const route = useRoute()
const router = useRouter()
const query = ref<string>((route.query.q as string) || '')
const page = ref<number>(Number(route.query.page || 1) || 1)

const { getRecipes } = useRecipes()

const pending = ref(true)
const error = ref<Error | null>(null)
const recipes = ref<RecipesResponse>({ items: [], page: 1, pageSize: 9, total: 0 })

async function load() {
  pending.value = true
  error.value = null
  try {
    recipes.value = await getRecipes({ q: query.value, page: page.value })
  } catch (e: any) {
    error.value = e
  } finally {
    pending.value = false
  }
}

function reload() { load() }
function onSearch(q: string) {
  query.value = q
  page.value = 1
  router.push({ path: '/', query: { q: q || undefined, page: page.value !== 1 ? page.value : undefined } })
  load()
}
function prevPage() {
  if (page.value <= 1) return
  page.value -= 1
  router.push({ path: '/', query: { q: query.value || undefined, page: page.value !== 1 ? page.value : undefined } })
  load()
}
function nextPage() {
  page.value += 1
  router.push({ path: '/', query: { q: query.value || undefined, page: page.value !== 1 ? page.value : undefined } })
  load()
}

watch(() => route.query, () => {
  query.value = (route.query.q as string) || ''
  page.value = Number(route.query.page || 1) || 1
  load()
}, { immediate: true })
</script>

<style scoped>
.text-ui-error { color: var(--ui-error); }
</style>
