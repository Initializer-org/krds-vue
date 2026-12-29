<script setup lang="ts">
  import { ref, computed } from 'vue'
  import {
    KrdsButton,
    KrdsFormGroup,
    KrdsFormLabel,
    KrdsInput,
    KrdsPagination,
    KrdsSpinner,
    KrdsStructuredList,
    KrdsTable
  } from '@krds.ui/vue'
  const query = ref<string | number>('')
  const rows = ref<{ name: string; method: string }[]>([])
  const page = ref(1)
  const cards = ref(false)
  const columns = [
    { name: 'name', field: 'name', label: '민원명' },
    { name: 'method', field: 'method', label: '신청 방법' }
  ]
  const size = 2
  const pages = computed(() => Math.ceil(rows.value.length / size))
  const items = computed(() => rows.value.slice((page.value - 1) * size, page.value * size))
  const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle')

  async function findServices(query: string, fail: boolean) {
    await new Promise(resolve => setTimeout(resolve, 500))
    if (fail) throw new Error('모의 통신 오류')
    return [
      { name: '등본 발급', method: '온라인' },
      { name: '전입신고', method: '온라인 또는 방문' },
      { name: '여권 재발급', method: '방문' }
    ].filter(row => row.name.includes(query.trim()))
  }

  async function search(fail = false) {
    if (status.value === 'loading') return
    page.value = 1
    status.value = 'loading'
    rows.value = []
    try {
      rows.value = await findServices(String(query.value), fail)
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
  </form>
  <template v-if="status === 'done' && rows.length">
    <KrdsButton type="button" variant="secondary" @click="cards = !cards">{{ cards ? '표로 보기' : '카드로 보기' }}</KrdsButton>
    <KrdsStructuredList v-if="cards">
      <li v-for="item in items" :key="item.name" class="structured-item">
        <div class="in">
          <div class="card-body">
            <div class="c-text">
              <p class="c-tit">{{ item.name }}</p>
              <p class="c-txt">{{ item.method }}</p>
            </div>
          </div>
        </div>
      </li>
    </KrdsStructuredList>
    <KrdsTable v-else caption="조회한 민원과 신청 방법" class="col data" :columns="columns" :rows="items" />
    <KrdsPagination v-if="pages > 1" v-model="page" :max="pages" />
  </template>
</template>
