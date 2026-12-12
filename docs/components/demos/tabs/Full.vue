<script setup lang="ts">
  import { KrdsTabs } from '@krds.ui/vue'

  const tabs = [
    { id: 'tab1', label: '신청 방법' },
    { id: 'tab2', label: '준비 서류' }
  ]
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 4rem">
    <KrdsTabs :tabs="tabs" full>
      <template #tab1>본인 인증을 마친 뒤 신청서를 작성합니다.</template>
      <template #tab2>신분증과 제출할 증빙 서류를 준비합니다.</template>
    </KrdsTabs>
    <KrdsTabs :tabs="tabs" variant="fill" full>
      <template #tab1>본인 인증을 마친 뒤 신청서를 작성합니다.</template>
      <template #tab2>신분증과 제출할 증빙 서류를 준비합니다.</template>
    </KrdsTabs>
  </div>
</template>
