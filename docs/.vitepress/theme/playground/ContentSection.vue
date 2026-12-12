<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsDisclosure, KrdsStructuredList, KrdsTabs, KrdsTextList } from '@krds.ui/vue'

  const tabs = [
    { id: 'overview', label: '서비스 개요' },
    { id: 'process', label: '이용 절차' }
  ]
  const services = [
    { title: '증명서 발급', text: '증명서 종류를 선택하고 서류를 첨부하는 과정을 연습합니다.', href: '#pg-form' },
    { title: '신청 내역 조회', text: '페이지별로 예시 신청일과 처리 상태를 확인합니다.', href: '#pg-navigation' }
  ]
  const guideOpen = ref(false)
</script>

<template>
  <KrdsTabs :tabs="tabs">
    <template #overview>
      <div class="pg-services">
        <KrdsStructuredList v-for="service in services" :key="service.href" :full="false">
          <template #cardBody>
            <a :href="service.href" class="c-text">
              <p class="c-tit"><span class="span">{{ service.title }}</span></p>
              <p class="c-txt">{{ service.text }}</p>
            </a>
          </template>
        </KrdsStructuredList>
      </div>
    </template>
    <template #process>
      <KrdsTextList type="ol" variant="ordered">
        <li><span class="num">1. </span>신청 내용을 입력합니다.</li>
        <li><span class="num">2. </span>입력 오류를 확인하고 수정합니다.</li>
        <li><span class="num">3. </span>확인 모달에서 예시 신청 결과를 확인합니다.</li>
      </KrdsTextList>
    </template>
  </KrdsTabs>
  <KrdsDisclosure v-model="guideOpen" title="체험을 마친 뒤에는" class="pg-section">
    <KrdsTextList type="ul" variant="dash">
      <li>신청서의 초기화 버튼을 누르면 입력값과 첨부 목록이 지워집니다.</li>
      <li>컴포넌트 찾기에서 사용한 요소의 이름을 검색해 코드 예제를 확인하세요.</li>
    </KrdsTextList>
  </KrdsDisclosure>
</template>
