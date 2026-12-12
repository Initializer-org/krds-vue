<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsSideNavigation, type SideNavItem } from '@krds.ui/vue'

  const menuItems = ref<SideNavItem[]>([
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
  ])
</script>

<template>
  <KrdsSideNavigation v-model="menuItems" title="1Depth-title" />
</template>
