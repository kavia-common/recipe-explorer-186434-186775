import type { GetRecipesParams, RecipesResponse, Recipe } from '~/composables/useRecipes'

const MOCK_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Lemon Herb Grilled Salmon',
    description: 'Fresh salmon fillets marinated with lemon, herbs, and olive oil.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop',
    tags: ['Seafood', 'Healthy', 'Dinner'],
    cuisine: 'American',
    difficulty: 'Easy',
    time: 30,
    ingredients: [
      '2 salmon fillets',
      '2 tbsp olive oil',
      '1 lemon (zest and juice)',
      '1 tsp dried oregano',
      'Salt and pepper to taste'
    ],
    steps: [
      'Preheat grill to medium-high.',
      'Whisk olive oil, lemon juice, zest, oregano, salt, and pepper.',
      'Brush marinade on salmon.',
      'Grill 4-5 minutes per side until flaky.',
      'Serve with lemon wedges.'
    ],
  },
  {
    id: '2',
    title: 'Creamy Mushroom Pasta',
    description: 'A comforting pasta with garlic, mushrooms, and parmesan.',
    image: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?q=80&w=1600&auto=format&fit=crop',
    tags: ['Pasta', 'Vegetarian'],
    cuisine: 'Italian',
    difficulty: 'Medium',
    time: 25,
    ingredients: [
      '200g pasta',
      '250g mushrooms, sliced',
      '2 cloves garlic, minced',
      '200ml cream',
      '50g parmesan, grated',
      'Salt and pepper'
    ],
    steps: [
      'Cook pasta according to package instructions.',
      'Sauté garlic and mushrooms until softened.',
      'Add cream and simmer.',
      'Toss with cooked pasta and parmesan.',
      'Season and serve.'
    ],
  },
  {
    id: '3',
    title: 'Spicy Chickpea Curry',
    description: 'Bold, aromatic curry with chickpeas and tomatoes.',
    image: 'https://images.unsplash.com/photo-1625944528496-9cca4fd9dfd9?q=80&w=1600&auto=format&fit=crop',
    tags: ['Vegan', 'Gluten-Free', 'Curry'],
    cuisine: 'Indian',
    difficulty: 'Easy',
    time: 35,
    ingredients: [
      '1 can chickpeas, drained',
      '1 onion, chopped',
      '2 cloves garlic, minced',
      '1 tbsp curry powder',
      '1 can diced tomatoes',
      '200ml coconut milk',
      'Salt to taste'
    ],
    steps: [
      'Sauté onion and garlic until fragrant.',
      'Add curry powder and toast briefly.',
      'Add tomatoes and simmer.',
      'Stir in chickpeas and coconut milk.',
      'Simmer 10-15 minutes. Adjust seasoning.'
    ],
  }
]

function filterByQuery(items: Recipe[], q?: string) {
  const query = (q || '').trim().toLowerCase()
  if (!query) return items
  return items.filter(r =>
    r.title.toLowerCase().includes(query) ||
    r.description.toLowerCase().includes(query) ||
    (r.tags || []).some(t => t.toLowerCase().includes(query))
  )
}

// PUBLIC_INTERFACE
export async function getRecipes(params: GetRecipesParams = {}): Promise<RecipesResponse> {
  const page = Math.max(1, params.page || 1)
  const pageSize = 9
  const items = filterByQuery(MOCK_RECIPES, params.q)
  const start = (page - 1) * pageSize
  const end = start + pageSize
  return {
    items: items.slice(start, end),
    page,
    pageSize,
    total: items.length
  }
}

// PUBLIC_INTERFACE
export async function getRecipeById(id: string): Promise<Recipe> {
  const found = MOCK_RECIPES.find(r => r.id === id)
  if (!found) {
    throw createError({ statusCode: 404, statusMessage: 'Recipe not found' })
  }
  return found
}
