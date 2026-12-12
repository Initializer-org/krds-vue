<script setup lang="ts">
  import { KrdsLink } from '@krds.ui/vue'
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 20px">
    <KrdsLink href="/guide/getting-started" size="medium" pure>
      <span class="underline">설치 방법</span>
    </KrdsLink>

    <KrdsLink href="/guide/application" size="large" basic target="_blank" title="새 창 열림">
      <span class="underline">민원 신청서 예제</span> <i class="svg-icon ico-go"></i>
    </KrdsLink>

    <KrdsLink href="/guide/faq" size="large" basic>
      <span class="underline hidden-underline">자주 묻는 질문</span>
    </KrdsLink>

    <KrdsLink href="/guide/ai" size="large" basic>
      <span>AI로 개발하기</span>
    </KrdsLink>
  </div>
</template>
