<script setup lang="ts">
  import { KrdsImage } from '@krds.ui/vue'
  const dimensions = { width: 480, height: 270 }
</script>

<template>
  <KrdsImage
    src="/demo/floor-map.svg"
    alt="정문으로 들어와 복도에서 오른쪽으로 가면 첫 번째 방이 민원실"
    caption="본관 1층 안내도"
    v-bind="dimensions"
  />
</template>
