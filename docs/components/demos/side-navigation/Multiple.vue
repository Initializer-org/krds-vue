<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsSideNavigation, type SideNavItem } from '@krds.ui/vue'

  const createItems = (): SideNavItem[] => [
    {
      text: '2Depth-menu',
      expanded: true,
      subItems: [
        {
          text: '3Depth-menu',
          expanded: false,
          popupTitle: '3Depth-title',
          subItems: [
            { text: '로그인', href: '/guide/login' },
            { text: '신청서', href: '/guide/application' },
            { text: '조회', href: '/guide/data-lookup' }
          ]
        },
        { text: '단계 이동', href: '/guide/multi-step' },
        { text: '질문 모음', href: '/guide/faq' }
      ]
    },
    {
      text: '2Depth-menu',
      expanded: false,
      subItems: [
        {
          text: '3Depth-menu',
          expanded: false,
          popupTitle: '3Depth-title',
          subItems: [
            { text: '설치', href: '/guide/getting-started' },
            { text: 'AI 문서', href: '/guide/ai' },
            { text: '입력 필드', href: '/components/input' }
          ]
        },
        { text: '선택 상자', href: '/components/select' },
        { text: '날짜 입력', href: '/components/date-input' }
      ]
    },
    {
      text: '2Depth-menu',
      expanded: false,
      subItems: [
        {
          text: '3Depth-menu',
          expanded: false,
          popupTitle: '3Depth-title',
          subItems: [
            { text: '첨부', href: '/components/file-upload' },
            { text: '표', href: '/components/table' },
            { text: '목록', href: '/components/structured-list' }
          ]
        },
        { text: '탭', href: '/components/tabs' },
        { text: '모달', href: '/components/modal' }
      ]
    }
  ]

  const first = ref(createItems())
  const second = ref(createItems())
</script>

<template>
  <div style="display: flex; gap: 2rem">
    <KrdsSideNavigation v-model="first" title="1Depth-title" aria-label="첫 번째 사이드 메뉴" style="flex: 1" />
    <KrdsSideNavigation v-model="second" title="1Depth-title" aria-label="두 번째 사이드 메뉴" style="flex: 1" />
  </div>
</template>
