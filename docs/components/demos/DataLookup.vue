<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsButton, KrdsFormGroup, KrdsFormLabel, KrdsInput, KrdsSpinner } from '@krds.ui/vue'
  const query = ref('')
  const rows = ref<string[]>([])
  const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle')

  async function findServices(term: string, fail: boolean) {
    await new Promise(resolve => setTimeout(resolve, 500))
    if (fail) throw new Error('모의 통신 오류')
    return ['등본 발급', '전입신고', '여권 재발급'].filter(name => name.includes(term.trim()))
  }

  async function search(fail = false) {
    if (status.value === 'loading') return
    status.value = 'loading'
    rows.value = []
    try {
      rows.value = await findServices(query.value, fail)
      status.value = 'done'
    } catch {
      status.value = 'error'
    }
  }
</script>

<template>
  <form class="fieldset" @submit.prevent="search()" @input="status = 'idle'">
    <KrdsFormGroup>
      <KrdsFormLabel for="term">민원 검색어</KrdsFormLabel>
      <KrdsInput id="term" v-model="query" :disabled="status === 'loading'" />
    </KrdsFormGroup>
    <div>
      <KrdsButton type="submit" :disabled="status === 'loading'">{{ status === 'error' ? '다시 조회' : '조회' }}</KrdsButton>
      <KrdsButton type="button" variant="secondary" :disabled="status === 'loading'" @click="search(true)">오류 재현</KrdsButton>
    </div>
    <div v-if="status === 'loading'" style="position: relative; height: 100px"><KrdsSpinner label="민원 조회 중" /></div>
    <p role="status">
      <span v-if="status === 'error'">조회에 실패했습니다. 다시 조회해 주세요.</span>
      <span v-if="status === 'done'">{{ rows.length ? `검색 결과 ${rows.length}건` : '검색 결과가 없습니다.' }}</span>
    </p>
    <ul v-if="status === 'done' && rows.length">
      <li v-for="name in rows" :key="name">{{ name }}</li>
    </ul>
  </form>
</template>
