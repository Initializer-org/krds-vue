<script setup lang="ts">
  import { KrdsMainMenu, type MainMenuItem } from '@krds.ui/vue'

  const items: MainMenuItem[] = [
    {
      text: '바로가기',
      title: '바로가기',
      layout: 'between',
      items: [
        { text: '로그인', href: '/guide/login' },
        { text: '신청서', href: '/guide/application' },
        { text: '조회', href: '/guide/data-lookup' },
        { text: '단계 이동', href: '/guide/multi-step' },
        { text: '질문 모음', href: '/guide/faq' },
        { text: '설치', href: '/guide/getting-started' }
      ]
    },
    { text: 'AI 문서', href: '/guide/ai' }
  ]
</script>

<template>
  <KrdsMainMenu :items="items" :backdrop="false" aria-label="주요 메뉴" />
</template>
