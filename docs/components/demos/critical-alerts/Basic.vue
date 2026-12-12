<script setup lang="ts">
  import { KrdsCriticalAlerts } from '@krds.ui/vue'
</script>

<template>
  <KrdsCriticalAlerts
    type="danger"
    message="시스템 점검 중에는 신청서를 제출할 수 없습니다."
    link-href="/guide/faq"
    link-text="자주 묻는 질문"
  />
</template>
