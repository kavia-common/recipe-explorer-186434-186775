<template>
  <form @submit.prevent="onSubmit" class="flex items-center w-full gap-2">
    <label :for="id" class="sr-only">Search recipes</label>
    <input
      :id="id"
      v-model="local"
      type="search"
      class="input"
      placeholder="Search recipes, tags..."
      @input="onInput"
      :aria-label="ariaLabel"
    />
    <button type="submit" class="btn btn-primary">Search</button>
  </form>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: string
  ariaLabel?: string
  id?: string
}>(), {
  modelValue: '',
  ariaLabel: 'Search recipes',
  id: 'search-input'
})

const emit = defineEmits<{
  (e: 'update:modelValue', v: string): void
  (e: 'submit', v: string): void
}>()

const router = useRouter()
const local = ref(props.modelValue)

watch(() => props.modelValue, v => { if (v !== local.value) local.value = v })

let timer: ReturnType<typeof setTimeout> | null = null
function onInput() {
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    emit('update:modelValue', local.value)
  }, 300)
}

function onSubmit() {
  emit('submit', local.value)
  router.push({ path: '/search', query: { q: local.value || undefined } })
}
</script>

<style>
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}
</style>
