<script setup lang="ts">
  import { nextTick, ref } from 'vue'
  import { KrdsCheckbox, KrdsFileUpload, type FileInfo } from '@krds.ui/vue'

  const files = ref<FileInfo[]>([])
  const fail = ref(false)

  function update(id: string, status: FileInfo['status'], errorMessage?: string) {
    files.value = files.value.map(item => (item.id === id ? { ...item, status, errorMessage } : item))
  }

  async function send(body: FormData, simulateFailure: boolean) {
    // 실제 연동 시 fetch 요청으로 교체하고 응답의 ok를 확인합니다.
    await new Promise(resolve => setTimeout(resolve, 700))
    if (simulateFailure || !body.has('file')) throw new Error('전송 실패')
  }

  async function upload(item: FileInfo) {
    // file-added 이후에 v-model에 새 파일 목록이 반영됩니다.
    await nextTick()
    const body = new FormData()
    body.append('file', item.file)
    update(item.id, 'uploading')
    try {
      await send(body, fail.value)
      update(item.id, 'completed')
    } catch {
      update(item.id, 'error', '모의 전송에 실패했습니다. 파일을 삭제한 뒤 다시 선택하세요.')
    }
  }
</script>

<template>
  <KrdsCheckbox v-model="fail">모의 전송 실패 재현</KrdsCheckbox>
  <KrdsFileUpload v-model="files" title="증빙 서류 전송 실습" description="선택한 파일은 서버로 전송하지 않습니다." @file-added="upload" />
  <p role="status">전송 완료 {{ files.filter(item => item.status === 'completed').length }}개</p>
</template>
