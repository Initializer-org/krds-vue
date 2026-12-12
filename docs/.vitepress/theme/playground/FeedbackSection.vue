<script setup lang="ts">
  import { nextTick, onBeforeUnmount, ref, watchPostEffect } from 'vue'
  import { KrdsBadge, KrdsButton, KrdsCriticalAlerts, KrdsSpinner, KrdsStep, KrdsStepIndicator, KrdsTag, KrdsTagGroup } from '@krds.ui/vue'
  import { records } from './records'

  const steps = ['신청', '서류 검토', '처리', '완료']
  const current = ref(0)
  const conditions = ['서울특별시', '복지', '청년']
  const filters = ref([...conditions])
  const removed = ref('')
  const tags = ref<HTMLElement>()
  const tagButtons = () => tags.value?.querySelectorAll<HTMLButtonElement>('.btn-delete')
  watchPostEffect(() => {
    const buttons = tagButtons()
    filters.value.forEach((name, i) => buttons?.[i]?.setAttribute('aria-label', name + ' 삭제'))
  })

  async function removeFilter(filter: string) {
    const index = filters.value.indexOf(filter)
    removed.value = filter
    filters.value = filters.value.filter(item => item !== filter)
    await nextTick()
    const buttons = tagButtons()
    const next = buttons?.[index] ?? buttons?.[index - 1] ?? document.getElementById('pg-undo')
    next?.focus()
  }

  async function restore(all = false) {
    filters.value = conditions.filter(item => all || item === removed.value || filters.value.includes(item))
    const index = all ? 0 : filters.value.indexOf(removed.value)
    removed.value = ''
    await nextTick()
    tagButtons()?.[index]?.focus()
  }

  const state = ref<'idle' | 'loading' | 'done'>('idle')
  let timer: number | undefined
  function load() {
    state.value = 'loading'
    timer = window.setTimeout(() => {
      state.value = 'done'
    }, 1500)
  }
  onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <KrdsCriticalAlerts type="info" message="점검 안내 예시입니다. 점검 중에는 신청서를 임시 저장할 수 없습니다." />
  <section class="pg-section" aria-labelledby="pg-steps-title">
    <h3 id="pg-steps-title">신청 진행 단계</h3>
    <KrdsStepIndicator :model-value="current">
      <KrdsStep v-for="(step, index) in steps" :key="step" :step="`${index + 1}단계`" :title="step" />
    </KrdsStepIndicator>
    <div class="pg-links">
      <KrdsButton variant="tertiary" :disabled="current === 0" @click="current--">이전 단계</KrdsButton>
      <KrdsButton variant="primary" :disabled="current === steps.length - 1" @click="current++">다음 단계</KrdsButton>
    </div>
    <div class="pg-row" role="status">
      <p>현재 단계: {{ current + 1 }} / {{ steps.length }}</p>
      <KrdsBadge type="bg-light" size="medium" :color="current === steps.length - 1 ? 'success' : 'information'">{{
        steps[current]
      }}</KrdsBadge>
    </div>
  </section>

  <section class="pg-section" aria-labelledby="pg-filters-title">
    <h3 id="pg-filters-title">검색 조건</h3>
    <p class="pg-hint">태그를 지운 뒤 마지막으로 삭제한 조건을 되돌려 보세요.</p>
    <div ref="tags" class="pg-row">
      <KrdsTagGroup v-if="filters.length">
        <KrdsTag v-for="filter in filters" :key="filter" @remove="removeFilter(filter)">{{ filter }}</KrdsTag>
      </KrdsTagGroup>
      <span v-else>선택한 조건이 없습니다.</span>
      <KrdsButton text size="small" :disabled="filters.length === conditions.length" @click="restore(true)">전체 복원</KrdsButton>
    </div>
    <div v-if="removed" class="pg-snackbar">
      <span role="status">‘{{ removed }}’ 조건을 삭제했습니다.</span>
      <KrdsButton id="pg-undo" text size="small" @click="restore()">되돌리기</KrdsButton>
    </div>
  </section>

  <section class="pg-section" aria-labelledby="pg-loading-title">
    <h3 id="pg-loading-title">처리 결과 조회</h3>
    <div class="pg-row">
      <KrdsButton variant="secondary" size="medium" :disabled="state === 'loading'" @click="load">처리 결과 불러오기</KrdsButton>
      <KrdsSpinner v-if="state === 'loading'" class="pg-spinner" label="결과 확인 중" />
    </div>
    <div role="status">
      <p v-if="state === 'done'" class="pg-toast">
        예시 민원 {{ records.length }}건을 확인했습니다. <a href="#pg-navigation">처리 내역 보기</a>
      </p>
    </div>
  </section>
</template>
