<script setup lang="ts">
  import { KrdsBadge, KrdsButton, KrdsIcon, KrdsStructuredList } from '@krds.ui/vue'
</script>

<template>
  <KrdsStructuredList>
    <template #cardTop>
      <KrdsBadge type="bg-light" color="primary">실습</KrdsBadge>
    </template>
    <template #cardBody>
      <a href="/guide/application" class="c-text">
        <p class="c-tit"><span class="span">민원 신청서 예제</span></p>
        <p class="c-txt">본인확인 수단을 고르고 신청 내용을 검토하는 과정을 실습합니다.</p>
        <p class="c-date">
          <strong class="key">실습 환경</strong>
          <span class="value">웹 브라우저</span>
        </p>
      </a>
      <div class="c-btn">
        <KrdsButton variant="secondary" size="medium">신청하기</KrdsButton>
      </div>
    </template>
    <template #cardBtm>
      <span class="tag">신청서</span>
      <span class="tag">입력 검증</span>
    </template>
    <template #cardBtn>
      <KrdsButton variant="tertiary" size="medium" class="text"> <KrdsIcon name="ico-share" /> 공유하기 </KrdsButton>
      <KrdsButton variant="tertiary" size="medium" class="text"> <KrdsIcon name="ico-like" /> 찜하기 </KrdsButton>
    </template>
  </KrdsStructuredList>
</template>
