<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsLanguageSwitcher } from '@krds.ui/vue'

  const languages = [
    { code: 'ko', name: '한국어', url: 'https://developer.mozilla.org/ko/docs/Web/HTML' },
    { code: 'en', name: 'English (영어)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
    { code: 'zh', name: '中文 (중국어)', url: 'https://developer.mozilla.org/zh-CN/docs/Web/HTML' },
    { code: 'ja', name: '日本語 (일본어)', url: 'https://developer.mozilla.org/ja/docs/Web/HTML' },
    { code: 'fr', name: 'français (프랑스어)', url: 'https://developer.mozilla.org/fr/docs/Web/HTML' }
  ]

  const selectedLanguage = ref('')
</script>

<template>
  <div style="height: 400px; padding: 50px">
    <KrdsLanguageSwitcher v-model="selectedLanguage" :language-list="languages" type="external">
      MDN HTML 문서 언어 선택
    </KrdsLanguageSwitcher>
  </div>
</template>
