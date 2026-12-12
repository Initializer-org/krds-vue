<script setup lang="ts">
  import { KrdsButton, KrdsFooter, KrdsIdentifier } from '@krds.ui/vue'
</script>

<template>
  <KrdsFooter>
    <template #top>
      <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
      <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
      <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
      <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
    </template>

    <template #logo>
      <span class="sr-only">KRDS - Korea Design System</span>
    </template>

    <template #content>
      <div class="f-info">
        <p class="info-addr">(26464) 강원특별자치도 원주시 건강로 32(반곡동) 국민건강보험공단</p>
        <ul class="info-cs">
          <li><strong class="strong">대표전화 1577-1000</strong><span class="span">(유료, 평일 09시~18시)</span></li>
          <li><strong class="strong">해외이용 82-33-811-2001</strong><span class="span">(유료, 평일 09시~18시)</span></li>
        </ul>
      </div>

      <div class="f-link">
        <div class="link-go">
          <KrdsButton text size="medium">찾아오시는 길 <i class="svg-icon ico-angle right"></i></KrdsButton>
          <KrdsButton text size="medium">이용안내 <i class="svg-icon ico-angle right"></i></KrdsButton>
          <KrdsButton text size="medium">직원검색 <i class="svg-icon ico-angle right"></i></KrdsButton>
        </div>
        <div class="link-sns">
          <a href="https://www.instagram.com/" class="krds-btn xlarge icon border" target="_blank" title="새 창 열기">
            <span class="sr-only">인스타그램</span>
            <i class="svg-icon ico-instagram"></i>
          </a>
          <a href="https://www.youtube.com/" class="krds-btn xlarge icon border" target="_blank" title="새 창 열기">
            <span class="sr-only">유튜브</span>
            <i class="svg-icon ico-youtube"></i>
          </a>
          <a href="https://x.com/" class="krds-btn xlarge icon border" target="_blank" title="새 창 열기">
            <span class="sr-only">X</span>
            <i class="svg-icon ico-sns-x"></i>
          </a>
          <a href="https://www.facebook.com/" class="krds-btn xlarge icon border" target="_blank" title="새 창 열기">
            <span class="sr-only">페이스북</span>
            <i class="svg-icon ico-facebook"></i>
          </a>
          <a href="https://blog.naver.com/" class="krds-btn xlarge icon border" target="_blank" title="새 창 열기">
            <span class="sr-only">블로그</span>
            <i class="svg-icon ico-blog"></i>
          </a>
        </div>
      </div>
    </template>

    <template #bottom>
      <div class="f-btm-text">
        <div class="f-menu">
          <a href="/guide/getting-started" class="point">시작하기</a>
          <a href="/guide/faq">자주 묻는 질문</a>
          <a href="/guide/ai">AI 개발 지침</a>
        </div>
        <p class="f-copy">© 2023 National Health Insurance Service. All rights reserved.</p>
      </div>
      <KrdsIdentifier>이 누리집은 보건복지부 누리집입니다.</KrdsIdentifier>
    </template>
  </KrdsFooter>
</template>
