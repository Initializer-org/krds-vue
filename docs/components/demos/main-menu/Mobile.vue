<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsMainMenu, type MainMenuItem } from '@krds.ui/vue'

  const items: MainMenuItem[] = [
    {
      text: '시작하기',
      subItems: [
        { text: '로그인', href: '/guide/login' },
        { text: '신청서', href: '/guide/application', selected: true },
        {
          text: '연관 예제',
          items: [
            { text: '조회', href: '/guide/data-lookup' },
            {
              text: '단계 이동',
              href: '/guide/multi-step',
              panelTitle: '단계 이동',
              items: [
                { text: '질문 모음', href: '/guide/faq' },
                { text: '설치', href: '/guide/getting-started' },
                { text: 'AI 문서', href: '/guide/ai' }
              ]
            },
            { text: '입력 필드', href: '/components/input' }
          ]
        }
      ]
    },
    {
      text: '컴포넌트',
      subItems: [
        { text: '선택 상자', href: '/components/select' },
        { text: '날짜 입력', href: '/components/date-input' }
      ]
    },
    {
      text: '파일과 표',
      subItems: [
        { text: '첨부', href: '/components/file-upload' },
        { text: '표', href: '/components/table' }
      ]
    },
    {
      text: '목록과 탭',
      subItems: [
        { text: '목록', href: '/components/structured-list' },
        { text: '탭', href: '/components/tabs' }
      ]
    }
  ]

  const isOpen = ref(false)
</script>

<template>
  <div>
    <button type="button" class="krds-btn medium primary" aria-controls="mobile-nav" :aria-expanded="isOpen" @click="isOpen = true">
      전체메뉴 열기
    </button>
    <KrdsMainMenu v-model:open="isOpen" variant="mobile" :items="items">
      <template #header>
        <div class="gnb-login">
          <a href="/guide/login" class="krds-btn large text">로그인 실습</a>
        </div>
      </template>
      <template #bottom>
        <a href="/guide/faq" class="krds-btn small text">자주 묻는 질문</a>
      </template>
    </KrdsMainMenu>
  </div>
</template>
