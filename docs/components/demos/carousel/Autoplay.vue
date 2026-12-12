<script setup lang="ts">
  import { KrdsCarousel } from '@krds.ui/vue'

  const slides = [
    { category: '신청 준비', title: '본인 인증 방법 확인' },
    { category: '신청서 작성', title: '제출할 서류 첨부' },
    { category: '처리 결과', title: '접수번호로 내역 확인' }
  ]
</script>

<template>
  <KrdsCarousel variant="banner" aria-label="자동 재생 캐러셀 예제" autoplay :autoplay-delay="3000" more-href="/components/">
    <div v-for="slide in slides" :key="slide.title" class="in">
      <div class="text">
        <p class="cate">{{ slide.category }}</p>
        <p class="tit">{{ slide.title }}</p>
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
</template>
