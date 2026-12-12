<script setup lang="ts">
  import { KrdsCriticalAlerts } from '@krds.ui/vue'
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 1rem">
    <KrdsCriticalAlerts type="danger" message="시스템 점검 중에는 신청서를 제출할 수 없습니다." link-href="/guide/faq" />
    <KrdsCriticalAlerts type="ok" message="점검이 끝나 모든 서비스를 이용할 수 있습니다." link-href="/guide/faq" />
    <KrdsCriticalAlerts type="info" message="접수 결과는 신청 내역에서 확인하세요." />
  </div>
</template>
