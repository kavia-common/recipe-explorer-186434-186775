# Recipe Explorer - Nuxt 3 Frontend

A Nuxt 3 app to browse, search, and view recipes. It uses an API if `NUXT_PUBLIC_API_BASE` is configured, otherwise falls back to local mock data.

## Theme
Ocean Professional: primary `#2563EB`, secondary/success `#F59E0B`, error `#EF4444`, background `#f9fafb`, surface `#ffffff`, text `#111827`. The UI uses rounded corners, subtle shadows, gradients, and transitions.

## Data Sources
- API mode: Set `NUXT_PUBLIC_API_BASE` to your backend URL, e.g. `https://api.example.com`. Required endpoints:
  - `GET /recipes?q=&page=`
  - `GET /recipes/:id`
- Mock mode: If `NUXT_PUBLIC_API_BASE` is empty or unset, the app uses local mocks in `~/mocks/recipes.ts`.

No new environment variables are introduced beyond those already present in the template. Other public keys from the environment are passed through for completeness.

## Quick Start

Install dependencies:
```bash
npm install
```

Run in dev:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production:
```bash
npm run preview
```

## Configure API vs Mock

- Using mock data (default if no API base set):
  - Simply run the app; it will use sample recipes in `mocks/recipes.ts`.

- Using real API:
  - Set environment variable before starting:
    - Linux/macOS:
      ```bash
      export NUXT_PUBLIC_API_BASE="https://your-api.example.com"
      npm run dev
      ```
    - Windows (PowerShell):
      ```powershell
      $env:NUXT_PUBLIC_API_BASE="https://your-api.example.com"
      npm run dev
      ```

## Pages

- `/` Home: Grid of recipes, search bar, pagination controls (client-side).
- `/search?q=...` Search: Query field with placeholder filter sidebar.
- `/recipes/:id` Details: Hero image, title, rating (static), tags, ingredients, steps, back and save buttons.

## Components
- `RecipeCard.vue`, `SearchBar.vue`, `TagPill.vue`
- `SkeletonCard.vue`, `SkeletonDetail.vue` for loading states

## Notes
- Telemetry is disabled by default via `NUXT_PUBLIC_NEXT_TELEMETRY_DISABLED=1` in runtime config.
- The app reads the following env variables if present: `NUXT_PUBLIC_API_BASE, NUXT_PUBLIC_BACKEND_URL, NUXT_PUBLIC_FRONTEND_URL, NUXT_PUBLIC_WS_URL, NUXT_PUBLIC_NODE_ENV, NUXT_PUBLIC_NEXT_TELEMETRY_DISABLED, NUXT_PUBLIC_ENABLE_SOURCE_MAPS, NUXT_PUBLIC_PORT, NUXT_PUBLIC_TRUST_PROXY, NUXT_PUBLIC_LOG_LEVEL, NUXT_PUBLIC_HEALTHCHECK_PATH, NUXT_PUBLIC_FEATURE_FLAGS, NUXT_PUBLIC_EXPERIMENTS_ENABLED`.
