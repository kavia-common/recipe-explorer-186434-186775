<template>
  <section>
    <div class="rounded-lg p-4 mb-4" style="background: linear-gradient(120deg, rgba(59,130,246,0.08), rgba(243,244,246,0.8)); border: 1px solid rgba(0,0,0,.05);">
      <h1 class="text-lg font-semibold mb-2 text-ui-primary">Search Recipes</h1>
      <SearchBar v-model="query" @submit="onSubmit" />
    </div>

    <div v-if="!query">
      <div class="card p-6">
        <p class="text-sm text-ui-muted">Enter a search query to find recipes.</p>
      </div>
    </div>
    <div v-else class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <aside class="card p-4 sm:col-span-2 lg:col-span-1">
        <h2 class="font-semibold mb-3">Filters</h2>
        <div class="space-y-3">
          <div>
            <label class="text-sm text-ui-muted block mb-1">Cuisine</label>
            <select class="input">
              <option>Any</option>
              <option>Italian</option>
              <option>American</option>
              <option>Indian</option>
            </select>
          </div>
          <div>
            <label class="text-sm text-ui-muted block mb-1">Difficulty</label>
            <select class="input">
              <option>Any</option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
          <div>
            <label class="text-sm text-ui-muted block mb-1">Max Time</label>
            <input class="input" type="number" placeholder="e.g. 30 min">
          </div>
          <button class="btn btn-outline w-full mt-2">Apply (placeholder)</button>
        </div>
      </aside>

      <div class="sm:col-span-2 lg:col-span-2">
        <div v-if="pending" class="grid gap-4 grid-cols-1 sm:grid-cols-2">
          <SkeletonCard v-for="i in 4" :key="i" />
        </div>
        <div v-else-if="error">
          <div class="card p-4">
            <p class="text-ui-error">Failed to load search results.</p>
            <button class="btn btn-outline mt-4" @click="reload">Retry</button>
          </div>
        </div>
        <div v-else>
          <div class="grid gap-4 grid-cols-1 sm:grid-cols-2">
            <RecipeCard v-for="r in results.items" :key="r.id" :recipe="r" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRecipes, type RecipesResponse } from '~/composables/useRecipes'

useHead({ title: 'Recipe Explorer - Search' })

const route = useRoute()
const router = useRouter()
const { getRecipes } = useRecipes()

const query = ref<string>((route.query.q as string) || '')
const pending = ref(false)
const error = ref<Error | null>(null)
const results = ref<RecipesResponse>({ items: [], page: 1, pageSize: 9, total: 0 })

function onSubmit(q: string) {
  router.push({ path: '/search', query: { q: q || undefined } })
  load()
}

async function load() {
  if (!query.value) return
  pending.value = true
  error.value = null
  try {
    results.value = await getRecipes({ q: query.value, page: 1 })
  } catch (e: any) {
    error.value = e
  } finally {
    pending.value = false
  }
}
function reload() { load() }

watch(() => route.query.q, (q) => {
  query.value = (q as string) || ''
  if (query.value) load()
}, { immediate: true })
</script>

<style scoped>
.text-ui-error { color: var(--ui-error); }
.space-y-3 > * + * { margin-top: .75rem; }
.w-full { width: 100%; }
.mt-2 { margin-top: .5rem; }
</style>
