<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsButton, KrdsFormGroup, KrdsFormLabel, KrdsInput, KrdsRadio } from '@krds.ui/vue'

  const name = ref<string | number>('')
  const method = ref<string | number | boolean>('')
  const review = ref('')

  function check() {
    if (!String(name.value).trim()) review.value = '신청인 이름을 입력하세요.'
    else if (!method.value) review.value = '본인확인 수단을 선택하세요.'
    else review.value = `${String(name.value).trim()} 님이 선택한 수단은 ${method.value}입니다.`
  }
</script>

<template>
  <form class="fieldset" @submit.prevent="check" @input="review = ''">
    <KrdsFormGroup>
      <KrdsFormLabel for="applicant">신청인 이름</KrdsFormLabel>
      <KrdsInput id="applicant" v-model="name" />
    </KrdsFormGroup>
    <fieldset>
      <legend>본인확인 수단</legend>
      <KrdsRadio v-model="method" name="method" value="휴대폰 인증">휴대폰 인증</KrdsRadio>
      <KrdsRadio v-model="method" name="method" value="간편인증">간편인증</KrdsRadio>
    </fieldset>
    <KrdsButton type="submit">입력 내용 확인</KrdsButton>
    <p role="status">{{ review }}</p>
  </form>
</template>
