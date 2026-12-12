<script setup lang="ts">
  import { KrdsMainMenu, type MainMenuItem } from '@krds.ui/vue'

  const items: MainMenuItem[] = [
    {
      text: '시작하기',
      subItems: [
        {
          text: '민원신청',
          title: '민원신청',
          titleLink: { href: '/guide/application', text: '신청 예제' },
          layout: 'between',
          banner: true,
          items: [
            { text: '로그인', href: '/guide/login' },
            { text: '신청서', href: '/guide/application' },
            { text: '조회', href: '/guide/data-lookup' },
            { text: '단계 이동', href: '/guide/multi-step', selected: true }
          ]
        },
        {
          text: '개발 가이드',
          title: '개발 가이드',
          items: [
            { text: '질문 모음', href: '/guide/faq' },
            { text: '설치', href: '/guide/getting-started' },
            { text: 'AI 문서', href: '/guide/ai' }
          ]
        },
        {
          text: '입력 요소',
          title: '입력 요소',
          items: [
            {
              text: '입력 필드',
              href: '/components/input',
              description: '메뉴명과 메뉴에 관한 간략한 설명이 표시되는 스타일입니다.',
              external: true
            },
            {
              text: '선택 상자',
              href: '/components/select',
              description: '메뉴명과 메뉴에 관한 간략한 설명이 표시되는 스타일입니다.',
              selected: true
            }
          ]
        },
        { text: '날짜 입력', href: '/components/date-input' },
        { text: '외부 서비스', href: 'https://www.krds.go.kr', external: true }
      ]
    },
    {
      text: '컴포넌트',
      subItems: [
        {
          text: '데이터',
          title: '데이터',
          layout: 'between',
          items: [
            { text: '첨부', href: '/components/file-upload' },
            { text: '표', href: '/components/table' },
            { text: '목록', href: '/components/structured-list' }
          ]
        },
        {
          text: '화면 구성',
          title: '화면 구성',
          items: [
            { text: '탭', href: '/components/tabs' },
            { text: '모달', href: '/components/modal' }
          ]
        }
      ]
    },
    {
      text: '바로가기',
      title: '바로가기',
      layout: 'between',
      items: [
        { text: '페이지 이동', href: '/components/pagination' },
        { text: '로그인', href: '/guide/login' },
        { text: '신청서', href: '/guide/application' },
        { text: '조회', href: '/guide/data-lookup' },
        { text: '단계 이동', href: '/guide/multi-step' },
        { text: '질문 모음', href: '/guide/faq' }
      ]
    },
    { text: '설치', href: '/guide/getting-started' }
  ]
</script>

<template>
  <KrdsMainMenu :items="items" :backdrop="false">
    <template #banner>
      <span class="krds-badge bg-secondary">신규 서비스</span>
      <button type="button" class="krds-btn medium text">메뉴명 <i class="svg-icon ico-angle right"></i></button>
    </template>
  </KrdsMainMenu>
</template>
