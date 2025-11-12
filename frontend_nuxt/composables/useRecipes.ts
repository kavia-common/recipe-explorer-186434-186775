import { Ref } from 'vue'

type Recipe = {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  cuisine?: string
  difficulty?: string
  time?: number
  ingredients?: string[]
  steps?: string[]
}

type GetRecipesParams = {
  q?: string
  page?: number
}

type RecipesResponse = {
  items: Recipe[]
  page: number
  pageSize: number
  total: number
}

function getPublicBase(): string | undefined {
  // Read from runtimeConfig public
  const config = useRuntimeConfig()
  const base = config.public?.NUXT_PUBLIC_API_BASE || config.public?.apiBase
  if (typeof base === 'string' && base.trim().length > 0) return base
  return undefined
}

// PUBLIC_INTERFACE
export function useRecipes() {
  /**
   * This composable abstracts fetching recipes from an API or local mock data.
   * If runtime public NUXT_PUBLIC_API_BASE is set, it uses useFetch to call:
   *  - GET {base}/recipes?q=&page=
   *  - GET {base}/recipes/:id
   * Otherwise, it falls back to local mocks in ~/mocks/recipes.
   */
  async function getRecipes(params: GetRecipesParams = {}): Promise<RecipesResponse> {
    const base = getPublicBase()
    const q = params.q ?? ''
    const page = params.page ?? 1

    if (base) {
      const { data, error } = await useFetch<RecipesResponse>(`${base.replace(/\/+$/, '')}/recipes`, {
        query: { q, page },
        key: `recipes-${q}-${page}`,
      })
      if (error.value) {
        throw createError({ statusCode: 500, statusMessage: error.value.message || 'Failed to load recipes' })
      }
      return data.value as RecipesResponse
    } else {
      const mod = await import('~/mocks/recipes')
      return mod.getRecipes({ q, page })
    }
  }

  // PUBLIC_INTERFACE
  async function getRecipeById(id: string): Promise<Recipe> {
    const base = getPublicBase()
    if (base) {
      const { data, error } = await useFetch<Recipe>(`${base.replace(/\/+$/, '')}/recipes/${encodeURIComponent(id)}`, {
        key: `recipe-${id}`,
      })
      if (error.value) {
        throw createError({ statusCode: 500, statusMessage: error.value.message || 'Failed to load recipe' })
      }
      return data.value as Recipe
    } else {
      const mod = await import('~/mocks/recipes')
      return mod.getRecipeById(id)
    }
  }

  return { getRecipes, getRecipeById }
}

export type { Recipe, RecipesResponse, GetRecipesParams }
