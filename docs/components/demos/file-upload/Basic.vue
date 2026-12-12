<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsFileUpload } from '@krds.ui/vue'
  import type { FileInfo } from '@krds.ui/vue'

  const files = ref<FileInfo[]>([])
</script>

<template>
  <KrdsFileUpload v-model="files" title="증빙 서류 첨부" description="연습용 파일을 선택해 목록에 추가하거나 삭제해 보세요." />
</template>
