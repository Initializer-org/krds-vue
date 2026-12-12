<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsAccordionGroup, KrdsAccordionItem } from '@krds.ui/vue'

  const openItem = ref<string>()
  const handleToggle = (id: string) => {
    openItem.value = openItem.value === id ? undefined : id
  }
</script>

<template>
  <KrdsAccordionGroup type-line>
    <KrdsAccordionItem id="line-1" :open-item="openItem" :heading-level="3" @toggle="handleToggle">
      <template #title>신청서를 임시 저장할 수 있나요?</template>
      <template #content>작성 화면에서 임시 저장을 누르면 나중에 이어서 쓸 수 있습니다.</template>
    </KrdsAccordionItem>
    <KrdsAccordionItem id="line-2" :open-item="openItem" :heading-level="3" @toggle="handleToggle">
      <template #title>저장한 신청서는 어디에 있나요?</template>
      <template #content>내 신청 내역에서 작성 중인 신청서를 선택하세요.</template>
    </KrdsAccordionItem>
  </KrdsAccordionGroup>
</template>
