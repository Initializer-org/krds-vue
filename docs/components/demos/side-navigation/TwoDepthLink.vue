<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsSideNavigation, type SideNavItem } from '@krds.ui/vue'

  const menuItems = ref<SideNavItem[]>([
    { text: '시작하기', href: '/guide/getting-started' },
    { text: '2Depth-action', onClick: event => event.preventDefault() },
    {
      text: '2Depth-menu',
      expanded: false,
      subItems: [
        {
          text: '3Depth-menu',
          expanded: false,
          popupTitle: '3Depth-title',
          subItems: [
            { text: '로그인', href: '/guide/login' },
            { text: '조회', href: '/guide/data-lookup' },
            { text: '다단계 신청', href: '/guide/multi-step' }
          ]
        },
        { text: '자주 묻는 질문', href: '/guide/faq' },
        { text: 'AI로 개발하기', href: '/guide/ai' }
      ]
    }
  ])
</script>

<template>
  <KrdsSideNavigation v-model="menuItems" title="1Depth-title" aria-label="사이드 메뉴" />
</template>
