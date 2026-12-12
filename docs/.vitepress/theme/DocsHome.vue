<script setup lang="ts">
  import { useData } from 'vitepress'
  import { VPHomeContent, VPHomeFeatures, VPHomeHero } from 'vitepress/theme-without-fonts'

  const { theme } = useData()
</script>

<template>
  <main class="VPHome" :class="{ 'external-link-icon-enabled': theme.externalLinkIcon }">
    <VPHomeHero />
    <VPHomeFeatures />
    <VPHomeContent><Content /></VPHomeContent>
  </main>
</template>

<style scoped>
  .VPHome {
    overflow-x: clip;
  }
</style>
