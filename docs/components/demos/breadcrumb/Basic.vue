<script setup lang="ts">
  import { KrdsBreadcrumb, type BreadcrumbItem } from '@krds.ui/vue'

  const items: BreadcrumbItem[] = [{ text: '홈', href: '/' }, { text: '컴포넌트', href: '/components/' }, { text: '브레드크럼' }]
</script>

<template>
  <KrdsBreadcrumb :items="items" />
</template>
