<script setup lang="ts">
  import { onBeforeUnmount, ref } from 'vue'
  import { useRoute } from 'vitepress'

  defineProps<{ label: string; id: string }>()
  const route = useRoute()
  const status = ref('')
  let timer: ReturnType<typeof setTimeout>
  onBeforeUnmount(() => clearTimeout(timer))

  async function copy(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !navigator.clipboard) return
    const link = event.currentTarget as HTMLAnchorElement
    event.preventDefault()
    try {
      await navigator.clipboard.writeText(link.href)
      status.value = '복사됨'
    } catch {
      status.value = '주소창에서 복사'
      location.href = link.href
    }
    clearTimeout(timer)
    timer = setTimeout(() => {
      status.value = ''
    }, 2400)
  }
</script>

<template>
  <a class="api-link" :href="`${route.path}?tab=api#${id}`" :aria-label="`${label} 주소 복사`" title="항목 주소 복사" @click="copy">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </svg>
    <span role="status" aria-live="polite">{{ status }}</span>
  </a>
</template>

<style scoped>
  .api-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 28px;
    min-height: 28px;
    margin-left: 4px;
    border-radius: 6px;
    vertical-align: middle;
    color: var(--vp-c-text-2);
    font-size: 12px;
    text-decoration: none;
  }
  .api-link:hover,
  .api-link:focus-visible {
    color: var(--vp-c-brand-1);
    background: var(--vp-c-brand-soft);
  }
</style>
