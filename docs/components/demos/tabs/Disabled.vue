<script setup lang="ts">
  import { KrdsTabs } from '@krds.ui/vue'

  const tabs = [
    { id: 'tab1', label: '신청 방법' },
    { id: 'tab2', label: '준비 서류', disabled: true },
    { id: 'tab3', label: '처리 결과' }
  ]
</script>

<template>
  <KrdsTabs :tabs="tabs">
    <template #tab1>본인 인증을 마친 뒤 신청서를 작성합니다.</template>
    <template #tab2>신분증과 제출할 증빙 서류를 준비합니다.</template>
    <template #tab3>신청 내역에서 처리 상태와 접수번호를 확인합니다.</template>
  </KrdsTabs>
</template>
