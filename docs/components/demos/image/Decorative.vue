<script setup lang="ts">
  import { KrdsImage } from '@krds.ui/vue'
  const dimensions = { width: 640, height: 120 }
</script>

<template>
  <KrdsImage src="/demo/pattern.svg" alt="" v-bind="dimensions" />
</template>
