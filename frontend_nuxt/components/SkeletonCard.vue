<template>
  <div class="card overflow-hidden animate-pulse">
    <div class="w-full" style="aspect-ratio:16/9;background:linear-gradient(90deg, #eef2ff 25%, #f8fafc 50%, #eef2ff 75%);"></div>
    <div class="p-4">
      <div class="h-5 rounded bg-gray-200 w-2/3 mb-2"></div>
      <div class="h-4 rounded bg-gray-100 w-full mb-1"></div>
      <div class="h-4 rounded bg-gray-100 w-5/6"></div>
      <div class="mt-3 flex gap-2">
        <div class="h-6 w-16 rounded-full bg-gray-100"></div>
        <div class="h-6 w-20 rounded-full bg-gray-100"></div>
      </div>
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
.bg-gray-100 { background-color: #f3f4f6; }
.bg-gray-200 { background-color: #e5e7eb; }
.w-2\/3 { width: 66.6667%; }
.w-5\/6 { width: 83.3333%; }
.h-5 { height: 1.25rem; }
.h-4 { height: 1rem; }
.h-6 { height: 1.5rem; }
.w-16 { width: 4rem; }
.w-20 { width: 5rem; }
.mb-2 { margin-bottom: .5rem; }
.mb-1 { margin-bottom: .25rem; }
.mt-3 { margin-top: .75rem; }
.p-4 { padding: 1rem; }
</style>
