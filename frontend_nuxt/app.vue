<template>
  <div class="min-h-screen bg-ui-bg text-ui-text flex flex-col">
    <NuxtRouteAnnouncer />
    <header class="bg-ui-surface shadow-sm sticky top-0 z-30">
      <nav class="container mx-auto px-4 py-4 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center space-x-3 group" aria-label="Recipe Explorer Home">
          <span class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/90 to-amber-400/90 flex items-center justify-center shadow-sm ring-1 ring-black/5 group-hover:scale-105 transition-transform">
            <span class="text-white font-bold">Rx</span>
          </span>
          <div>
            <span class="block text-lg font-semibold text-ui-primary">Recipe Explorer</span>
            <span class="block text-xs text-ui-muted">Discover, search, and cook</span>
          </div>
        </NuxtLink>

        <div class="flex items-center space-x-2">
          <NuxtLink to="/" class="nav-link">Home</NuxtLink>
          <NuxtLink to="/search" class="nav-link">Search</NuxtLink>
        </div>
      </nav>
    </header>

    <main class="flex-1 container mx-auto px-4 py-6">
      <NuxtPage />
    </main>

    <footer class="bg-ui-surface border-t border-black/5">
      <div class="container mx-auto px-4 py-6 text-sm text-ui-muted flex items-center justify-between">
        <span>© {{ new Date().getFullYear() }} Recipe Explorer</span>
        <span>Ocean Professional Theme</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// No additional logic needed here; pages & components handle data.
</script>

<style>
/* Minimal utility-like CSS to mimic Tailwind for this project */
:root{
  --ui-primary:#2563EB;
  --ui-secondary:#F59E0B;
  --ui-success:#F59E0B;
  --ui-error:#EF4444;
  --ui-bg:#f9fafb;
  --ui-surface:#ffffff;
  --ui-text:#111827;
  --ui-muted:#6b7280;
}

* { box-sizing: border-box; }
html, body, #__nuxt { height: 100%; }

.bg-ui-bg { background-color: var(--ui-bg); }
.bg-ui-surface { background-color: var(--ui-surface); }
.text-ui-text { color: var(--ui-text); }
.text-ui-primary { color: var(--ui-primary); }
.text-ui-muted { color: var(--ui-muted); }

.container { max-width: 1120px; }

/* Layout helpers */
.min-h-screen { min-height: 100vh; }
.flex { display: flex; }
.flex-col { flex-direction: column; }
.flex-1 { flex: 1 1 0%; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }

/* Spacing utilities */
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-4 { padding-top: 1rem; padding-bottom: 1rem; }
.py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
.mx-auto { margin-left: auto; margin-right: auto; }
.space-x-2 > * + * { margin-left: .5rem; }
.space-x-3 > * + * { margin-left: .75rem; }
.mt-4 { margin-top: 1rem; }

/* Typography */
.text-lg { font-size: 1.125rem; line-height: 1.75rem; }
.text-sm { font-size: .875rem; line-height: 1.25rem; }
.text-xs { font-size: .75rem; line-height: 1rem; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }

/* Effects */
.shadow-sm { box-shadow: 0 1px 2px rgba(0,0,0,.05); }
.border-t { border-top: 1px solid; }
.border { border: 1px solid; }
.border-black\/5 { border-color: rgba(0,0,0,.05); }
.sticky { position: sticky; }
.top-0 { top: 0; }
.z-30 { z-index: 30; }
.ring-1 { box-shadow: 0 0 0 1px rgba(0,0,0,.05) inset; }

/* Buttons and links */
a { color: inherit; text-decoration: none; }
.nav-link {
  padding: .5rem .75rem;
  border-radius: .5rem;
  color: var(--ui-text);
  transition: background-color .2s ease, color .2s ease, transform .2s ease;
}
.nav-link:hover { background: rgba(37,99,235,.08); color: var(--ui-primary); }

/* Components helpers */
.rounded { border-radius: .5rem; }
.rounded-lg { border-radius: .75rem; }
.rounded-full { border-radius: 9999px; }
.transition { transition: all .2s ease; }

/* Grid */
.grid { display: grid; }
.gap-4 { grid-gap: 1rem; }
.grid-cols-1 { grid-template-columns: repeat(1,minmax(0,1fr)); }
@media (min-width: 640px) { .sm\:grid-cols-2 { grid-template-columns: repeat(2,minmax(0,1fr)); } }
@media (min-width: 1024px) { .lg\:grid-cols-3 { grid-template-columns: repeat(3,minmax(0,1fr)); } }

/* Badge/Tag */
.tag-pill {
  display: inline-flex;
  align-items: center;
  padding: .125rem .5rem;
  background: rgba(37,99,235,.08);
  color: var(--ui-primary);
  border: 1px solid rgba(37,99,235,.15);
  border-radius: 9999px;
  font-size: .75rem;
  line-height: 1rem;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: .5rem .75rem;
  border-radius: .5rem;
  font-weight: 600;
  transition: transform .1s ease, box-shadow .2s ease, background-color .2s ease, color .2s ease;
  border: 1px solid transparent;
}
.btn-primary {
  background: var(--ui-primary);
  color: white;
  box-shadow: 0 1px 2px rgba(37,99,235,.3);
}
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 8px rgba(37,99,235,.25); }
.btn-outline {
  background: var(--ui-surface);
  color: var(--ui-primary);
  border-color: rgba(37,99,235,.25);
}
.btn-outline:hover { background: rgba(37,99,235,.06); }

/* Inputs */
.input {
  width: 100%;
  padding: .5rem .75rem;
  border-radius: .5rem;
  border: 1px solid rgba(0,0,0,.1);
  background: var(--ui-surface);
  color: var(--ui-text);
  outline: none;
  transition: box-shadow .2s ease, border-color .2s ease;
}
.input:focus {
  border-color: var(--ui-primary);
  box-shadow: 0 0 0 3px rgba(37,99,235,.2);
}

/* Card */
.card {
  background: var(--ui-surface);
  border: 1px solid rgba(0,0,0,.06);
  border-radius: .75rem;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0,0,0,.05);
  transition: transform .2s ease, box-shadow .2s ease;
}
.card:hover { transform: translateY(-2px); box-shadow: 0 8px 16px rgba(0,0,0,.08); }

/* Helpers */
.w-9 { width: 2.25rem; }
.h-9 { height: 2.25rem; }
.group:hover .group-hover\:scale-105 { transform: scale(1.05); }
</style>
