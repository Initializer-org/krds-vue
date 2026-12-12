<script setup lang="ts">
  import { KrdsCarousel } from '@krds.ui/vue'

  const slides = [
    { title: '로그인', description: '인증 수단을 선택하고 실습 계정으로 로그인합니다.', href: '/guide/login' },
    { title: '신청서 작성', description: '필수 항목을 입력하고 오류를 수정합니다.', href: '/guide/application' },
    { title: '단계별 신청', description: '수령 방법을 선택한 뒤 신청 내용을 확인합니다.', href: '/guide/multi-step' },
    { title: '신청 내역 조회', description: '민원명을 입력하고 검색 결과를 확인합니다.', href: '/guide/data-lookup' }
  ]
</script>

<template>
  <div style="background-color: #d8e4f2">
    <KrdsCarousel variant="visual" aria-label="분수형 페이지네이션 캐러셀 예제" pagination="fraction">
      <div v-for="slide in slides" :key="slide.title" class="in">
        <div class="text">
          <p class="tit">{{ slide.title }}</p>
          <p class="txt">{{ slide.description }}</p>
          <a :href="slide.href" class="krds-btn primary">{{ slide.title }} 실습</a>
        </div>
        <div class="im">
          <svg width="243" height="178" viewBox="0 0 243 178" fill="none" aria-hidden="true">
            <rect x="60" y="10" width="123" height="155" rx="12" fill="white" />
            <path d="M85 46H158 M85 68H136" stroke="#4774a9" stroke-width="8" stroke-linecap="round" />
            <path d="M96 114L114 132L148 98" stroke="#156758" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>
    </KrdsCarousel>
  </div>
</template>
