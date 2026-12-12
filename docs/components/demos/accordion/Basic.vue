<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsAccordionGroup, KrdsAccordionItem } from '@krds.ui/vue'

  const openItem = ref<string>()
  const handleToggle = (id: string) => {
    openItem.value = openItem.value === id ? undefined : id
  }
</script>

<template>
  <KrdsAccordionGroup>
    <KrdsAccordionItem
      id="basic-1"
      :open-item="openItem"
      :heading-level="3"
      title="신청서는 어디에서 작성하나요?"
      content="로그인한 뒤 민원 신청 메뉴에서 신청서 작성을 선택하세요."
      @toggle="handleToggle"
    />
    <KrdsAccordionItem
      id="basic-2"
      :open-item="openItem"
      :heading-level="3"
      title="접수 내역은 어떻게 확인하나요?"
      content="신청 내역에서 접수번호나 민원명으로 검색하세요."
      @toggle="handleToggle"
    />
  </KrdsAccordionGroup>
</template>
