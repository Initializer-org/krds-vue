<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { KrdsBadge, KrdsButton, KrdsPagination, KrdsTable } from '@krds.ui/vue'
  import { records } from './records'

  const columns = [
    { name: 'title', label: '민원명', field: 'title' },
    { name: 'date', label: '신청일', field: 'date' },
    { name: 'status', label: '상태', field: 'status' }
  ]
  const statusColor: Record<string, 'success' | 'information' | 'gray'> = { 완료: 'success', '처리 중': 'information', 접수: 'gray' }
  const pageSize = 2
  const page = ref(1)
  const pageCount = Math.ceil(records.length / pageSize)
  const rows = computed(() => records.slice((page.value - 1) * pageSize, page.value * pageSize))
  function backToContent() {
    document.getElementById('container')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
</script>

<template>
  <p class="pg-hint">페이지를 바꾸면 아래 표의 예시 민원 내역도 바뀝니다.</p>
  <div class="pg-table">
    <KrdsTable caption="예시 민원 처리 현황" class="col data" :columns="columns" :rows="rows">
      <template #cell-status="{ value }">
        <KrdsBadge type="bg-light" :color="statusColor[value as string]" size="medium">{{ value }}</KrdsBadge>
      </template>
    </KrdsTable>
  </div>
  <KrdsPagination v-model="page" :max="pageCount" :page-range="3" />
  <p role="status" class="pg-hint">현재 페이지: {{ page }} / {{ pageCount }}</p>
  <div class="pg-row">
    <a class="krds-btn medium text" href="https://github.com/Initializer-org/krds-vue/issues"
      >문의 및 건의 <i class="svg-icon ico-angle right" aria-hidden="true"></i
    ></a>
    <KrdsButton class="pg-top" variant="tertiary" size="medium" @click="backToContent">
      <i class="svg-icon ico-go-top" aria-hidden="true"></i><span>본문 처음으로</span>
    </KrdsButton>
  </div>
</template>
