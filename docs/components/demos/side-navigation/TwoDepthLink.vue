<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsSideNavigation, type SideNavItem } from '@krds.ui/vue'

  const selected = ref(false)
  const menuItems = ref<SideNavItem[]>([
    { text: '시작하기', href: '/guide/getting-started' },
    {
      text: '메뉴 선택 확인',
      onClick: event => {
        event.preventDefault()
        selected.value = true
      }
    },
    {
      text: '민원 신청',
      expanded: false,
      subItems: [
        {
          text: '온라인 민원',
          expanded: false,
          popupTitle: '온라인 민원 바로가기',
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
  <KrdsSideNavigation v-model="menuItems" title="민원 서비스 안내" aria-label="사이드 메뉴" />
  <p role="status">{{ selected ? '메뉴 선택을 확인했습니다.' : '' }}</p>
</template>
