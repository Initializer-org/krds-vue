<script setup lang="ts">
  import { KrdsTag, KrdsTagGroup } from '@krds.ui/vue'
</script>

<template>
  <div>
    <KrdsTagGroup size="large" style="margin-bottom: 1rem">
      <KrdsTag link href="/components/">컴포넌트</KrdsTag>
      <KrdsTag link href="https://www.krds.go.kr/" target="_blank" rel="noopener">외부 링크</KrdsTag>
      <KrdsTag link href="/guide/data-lookup">검색</KrdsTag>
    </KrdsTagGroup>

    <KrdsTagGroup size="medium" style="margin-bottom: 1rem">
      <KrdsTag link href="/components/">컴포넌트</KrdsTag>
      <KrdsTag link href="https://www.krds.go.kr/" target="_blank" rel="noopener">외부 링크</KrdsTag>
      <KrdsTag link href="/guide/data-lookup">검색</KrdsTag>
    </KrdsTagGroup>

    <KrdsTagGroup size="small">
      <KrdsTag link href="/components/">컴포넌트</KrdsTag>
      <KrdsTag link href="https://www.krds.go.kr/" target="_blank" rel="noopener">외부 링크</KrdsTag>
      <KrdsTag link href="/guide/data-lookup">검색</KrdsTag>
    </KrdsTagGroup>
  </div>
</template>
