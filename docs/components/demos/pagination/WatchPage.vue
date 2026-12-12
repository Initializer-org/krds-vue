<script setup lang="ts">
  import { ref, watch } from 'vue'
  import { KrdsPagination } from '@krds.ui/vue'

  const services = ['전입신고', '주민등록등본 발급', '여권 재발급', '지방세 납세증명', '출생신고']
  const pageSize = 2
  const page = ref(1)
  const results = ref<string[]>([])
  const loading = ref(true)

  watch(
    page,
    (number, _, onCleanup) => {
      if (typeof window === 'undefined') return
      loading.value = true
      const start = (number - 1) * pageSize
      // 이전 조회가 끝나기 전에 페이지가 바뀌면 해당 응답을 취소합니다.
      const timer = setTimeout(() => {
        results.value = services.slice(start, start + pageSize)
        loading.value = false
      }, 350)
      onCleanup(() => clearTimeout(timer))
    },
    { immediate: true }
  )
</script>

<template>
  <p role="status">{{ loading ? '민원 조회 중' : `${page}페이지 · ${results.join(', ')}` }}</p>
  <KrdsPagination v-model="page" :max="Math.ceil(services.length / pageSize)" aria-label="민원 조회 결과 페이지" />
</template>
