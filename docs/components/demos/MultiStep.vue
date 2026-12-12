<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsButton, KrdsFormGroup, KrdsFormLabel, KrdsInput, KrdsStep, KrdsStepIndicator } from '@krds.ui/vue'
  const step = ref(0)
  const purpose = ref('')
  const error = ref('')

  function next() {
    if (step.value === 0 && !purpose.value.trim()) {
      error.value = '발급 용도를 입력하세요.'
      return
    }
    if (step.value === 2) purpose.value = ''
    step.value = step.value === 2 ? 0 : step.value + 1
  }
</script>

<template>
  <div class="fieldset">
    <KrdsStepIndicator :model-value="step">
      <KrdsStep step="1단계" title="입력" />
      <KrdsStep step="2단계" title="확인" />
      <KrdsStep step="3단계" title="완료" />
    </KrdsStepIndicator>
    <KrdsFormGroup v-if="step === 0">
      <KrdsFormLabel for="purpose">발급 용도</KrdsFormLabel>
      <KrdsInput id="purpose" v-model="purpose" @update:model-value="error = ''" />
    </KrdsFormGroup>
    <p role="status">
      <span v-if="step === 0">{{ error }}</span>
      <span v-if="step === 1">발급 용도는 {{ purpose.trim() }}입니다. 이대로 진행할까요?</span>
      <span v-if="step === 2">신청 실습이 끝났습니다.</span>
    </p>
    <div>
      <KrdsButton v-if="step === 1" variant="secondary" @click="step = 0">이전</KrdsButton>
      <KrdsButton @click="next">{{ ['다음', '신청 확인', '다시 시작'][step] }}</KrdsButton>
    </div>
  </div>
</template>
