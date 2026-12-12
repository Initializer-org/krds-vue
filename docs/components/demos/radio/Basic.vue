<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsCheckArea, KrdsRadio } from '@krds.ui/vue'

  const selectedValue = ref<string | number | boolean>('option2')
  const selectedValue2 = ref<string | number | boolean>('option4')
  const selectedWithDescription = ref<string | number | boolean>('option1')
</script>

<template>
  <div>
    <div style="margin-bottom: 2rem">
      <KrdsCheckArea>
        <KrdsRadio v-model="selectedValue" value="option1" name="basic">기본</KrdsRadio>
        <KrdsRadio v-model="selectedValue" value="option2" name="basic">선택됨</KrdsRadio>
        <KrdsRadio v-model="selectedValue" value="option3" name="basic" disabled>비활성화</KrdsRadio>
        <KrdsRadio v-model="selectedValue2" value="option4" name="basic2" disabled>선택된 비활성화</KrdsRadio>
      </KrdsCheckArea>
    </div>

    <div>
      <KrdsCheckArea column>
        <KrdsRadio v-model="selectedWithDescription" value="option1" name="withDesc">
          온라인 발급
          <template #description>발급이 끝나면 신청 내역에서 출력합니다.</template>
        </KrdsRadio>
        <KrdsRadio v-model="selectedWithDescription" value="option2" name="withDesc">
          방문 수령
          <template #description>신분증을 지참하고 예약한 창구를 방문합니다.</template>
        </KrdsRadio>
      </KrdsCheckArea>
    </div>
  </div>
</template>
