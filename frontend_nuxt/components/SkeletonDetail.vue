<template>
  <div class="animate-pulse">
    <div class="w-full rounded-lg mb-4" style="aspect-ratio:16/9;background:linear-gradient(90deg, #eef2ff 25%, #f8fafc 50%, #eef2ff 75%);"></div>
    <div class="h-7 bg-gray-200 rounded w-1/2 mb-3"></div>
    <div class="flex gap-2 mb-4">
      <div class="h-6 w-20 rounded-full bg-gray-100"></div>
      <div class="h-6 w-20 rounded-full bg-gray-100"></div>
    </div>
    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2">
      <div class="h-40 bg-gray-100 rounded"></div>
      <div class="h-40 bg-gray-100 rounded"></div>
    </div>
  </div>
</template>

<style>
.animate-pulse {
  animation: pulse 1.5s ease-in-out infinite;
}
@keyframes pulse {
  0%,100% { opacity: .6; }
  50% { opacity: 1; }
}
.grid { display: grid; }
.gap-4 { grid-gap: 1rem; }
.grid-cols-1 { grid-template-columns: repeat(1,minmax(0,1fr)); }
@media (min-width: 640px) { .sm\:grid-cols-2 { grid-template-columns: repeat(2,minmax(0,1fr)); } }
.bg-gray-100 { background-color: #f3f4f6; }
.bg-gray-200 { background-color: #e5e7eb; }
.h-7 { height: 1.75rem; }
.h-6 { height: 1.5rem; }
.w-20 { width: 5rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-3 { margin-bottom: .75rem; }
.rounded { border-radius: .5rem; }
.rounded-lg { border-radius: .75rem; }
.gap-2 > * + * { margin-left: .5rem; }
</style>
