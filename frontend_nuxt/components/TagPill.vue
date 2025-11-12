<template>
  <span class="tag-pill"><slot>{{ label }}</slot></span>
</template>

<script setup lang="ts">
defineProps<{ label?: string }>()
</script>
