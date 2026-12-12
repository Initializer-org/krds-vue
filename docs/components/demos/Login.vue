<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsButton, KrdsFormGroup, KrdsFormLabel, KrdsInput, KrdsRadio } from '@krds.ui/vue'
  const id = ref<string | number>('')
  const method = ref<string | number | boolean>('휴대폰 인증')
  const pending = ref(false)
  const message = ref('')

  async function login() {
    if (pending.value) return
    if (!String(id.value).trim()) {
      message.value = '실습용 아이디를 입력하세요.'
      return
    }
    pending.value = true
    message.value = '계정 확인 중'
    try {
      // 화면 상태를 실습하기 위한 모의 응답입니다.
      await new Promise(resolve => setTimeout(resolve, 500))
      message.value = String(id.value).trim() === 'demo' ? `${method.value} 로그인 실습 완료` : '실습용 아이디 demo를 입력하세요.'
    } finally {
      pending.value = false
    }
  }
</script>

<template>
  <form class="fieldset" @submit.prevent="login" @input="message = ''">
    <KrdsFormGroup>
      <KrdsFormLabel for="demo-id">실습용 아이디</KrdsFormLabel>
      <KrdsInput id="demo-id" v-model="id" :disabled="pending" autocomplete="off" />
    </KrdsFormGroup>
    <fieldset>
      <legend>인증 수단</legend>
      <KrdsRadio v-model="method" name="method" value="휴대폰 인증" :disabled="pending">휴대폰 인증</KrdsRadio>
      <KrdsRadio v-model="method" name="method" value="간편인증" :disabled="pending">간편인증</KrdsRadio>
    </fieldset>
    <KrdsButton type="submit" :disabled="pending">로그인 실습</KrdsButton>
    <p role="status">{{ message }}</p>
  </form>
</template>
