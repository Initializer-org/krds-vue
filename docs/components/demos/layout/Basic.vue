<script setup lang="ts">
  import {
    KrdsBreadcrumb,
    KrdsButton,
    KrdsFooter,
    KrdsHeader,
    KrdsIdentifier,
    KrdsLayout,
    KrdsMainMenu,
    KrdsMasthead,
    KrdsSkipLink
  } from '@krds.ui/vue'
  const titleAttrs = { 'data-type': 'responsive' }
</script>

<template>
  <KrdsLayout class="custom-layout">
    <KrdsSkipLink href="#container">본문 바로가기</KrdsSkipLink>
    <KrdsMasthead>이 누리집은 대한민국 공식 전자정부 누리집입니다.</KrdsMasthead>
    <KrdsHeader>
      <template #utility>
        <ul class="utility-list">
          <li>
            <a href="https://www.krds.go.kr/" class="krds-btn small text" target="_blank" title="새 창 열기">
              KRDS <i class="svg-icon ico-go"></i>
            </a>
          </li>
          <li>
            <div class="krds-drop-wrap">
              <button type="button" class="krds-btn small text drop-btn">이용 안내 <i class="svg-icon ico-toggle"></i></button>
              <div class="drop-menu">
                <div class="drop-in">
                  <ul class="drop-list">
                    <li><a href="/guide/multi-step" class="item-link">단계 이동</a></li>
                    <li><a href="/guide/faq" class="item-link">질문 모음</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </template>

      <template #branding>
        <h2 class="logo">
          <a href="/">
            <span class="sr-only">KRDS - Korea Design System</span>
          </a>
        </h2>
        <div class="header-actions">
          <button type="button" class="btn-navi sch" title="통합검색 레이어">통합검색</button>
          <a href="/guide/login" class="btn-navi login">로그인</a>
          <button type="button" class="btn-navi join">회원가입</button>
          <button type="button" class="btn-navi all" aria-controls="mobile-nav">전체메뉴</button>
        </div>
      </template>

      <template #navigation>
        <KrdsMainMenu
          :items="[
            { text: '회원 서비스', subItems: [{ text: '본인 인증', items: [{ text: '로그인', href: '/guide/login' }] }] },
            { text: '민원 서비스', subItems: [{ text: '신청 준비', items: [{ text: '신청서', href: '/guide/application' }] }] },
            { text: '조회', href: '/guide/data-lookup' }
          ]"
        />
      </template>
    </KrdsHeader>
    <div id="container">
      <div class="inner in-between">
        <nav class="krds-side-navigation">
          <h2 class="lnb-tit">민원 서비스 안내</h2>
          <!-- lnb-list -->
          <ul class="lnb-list">
            <li class="lnb-item">
              <button type="button" class="lnb-btn lnb-toggle" aria-controls="lnbmenu-e7xeix1" aria-expanded="false">개발 시작</button>
              <!-- lnb-submenu -->
              <div class="lnb-submenu">
                <ul id="lnbmenu-e7xeix1">
                  <li class="lnb-subitem">
                    <button
                      type="button"
                      class="lnb-btn lnb-toggle-popup"
                      aria-controls="lnbmenu-o4g3re9"
                      aria-expanded="false"
                      aria-haspopup="true"
                    >
                      설치와 입력 요소
                    </button>
                    <!-- lnb-submenu-lv2 -->
                    <div class="lnb-submenu-lv2" id="lnbmenu-o4g3re9">
                      <button type="button" class="lnb-btn-tit">설치와 입력 요소 바로가기</button>
                      <ul>
                        <li><a href="/guide/getting-started" class="lnb-btn">설치</a></li>
                        <li><a href="/guide/ai" class="lnb-btn">AI 문서</a></li>
                        <li><a href="/components/input" class="lnb-btn">입력 필드</a></li>
                        <li><a href="/components/select" class="lnb-btn">선택 상자</a></li>
                        <li><a href="/components/date-input" class="lnb-btn">날짜 입력</a></li>
                      </ul>
                    </div>
                    <!-- //lnb-submenu-lv2 -->
                  </li>
                  <li class="lnb-subitem"><a href="/components/file-upload" class="lnb-btn lnb-link">첨부</a></li>
                  <li class="lnb-subitem"><a href="/components/table" class="lnb-btn lnb-link">표</a></li>
                </ul>
              </div>
              <!-- //lnb-submenu -->
            </li>
            <li class="lnb-item">
              <button type="button" class="lnb-btn lnb-toggle" aria-controls="lnbmenu-jxx21y4" aria-expanded="false">화면 구성</button>
              <!-- lnb-submenu -->
              <div class="lnb-submenu">
                <ul id="lnbmenu-jxx21y4">
                  <li class="lnb-subitem">
                    <button
                      type="button"
                      class="lnb-btn lnb-toggle-popup"
                      aria-controls="lnbmenu-j6hmfzo"
                      aria-expanded="false"
                      aria-haspopup="true"
                    >
                      데이터와 화면 전환
                    </button>
                    <!-- lnb-submenu-lv2 -->
                    <div class="lnb-submenu-lv2" id="lnbmenu-j6hmfzo">
                      <button type="button" class="lnb-btn-tit">데이터와 화면 전환 바로가기</button>
                      <ul>
                        <li><a href="/components/structured-list" class="lnb-btn">목록</a></li>
                        <li><a href="/components/tabs" class="lnb-btn">탭</a></li>
                        <li><a href="/components/modal" class="lnb-btn">모달</a></li>
                      </ul>
                    </div>
                    <!-- //lnb-submenu-lv2 -->
                  </li>
                  <li class="lnb-subitem"><a href="/components/pagination" class="lnb-btn lnb-link">페이지 이동</a></li>
                  <li class="lnb-subitem"><a href="/guide/login" class="lnb-btn lnb-link">로그인</a></li>
                </ul>
              </div>
              <!-- //lnb-submenu -->
            </li>
            <li class="lnb-item">
              <button type="button" class="lnb-btn lnb-toggle" aria-controls="lnbmenu-7fsvaio" aria-expanded="false">민원 실습</button>
              <!-- lnb-submenu -->
              <div class="lnb-submenu">
                <ul id="lnbmenu-7fsvaio">
                  <li class="lnb-subitem">
                    <button
                      type="button"
                      class="lnb-btn lnb-toggle-popup"
                      aria-controls="lnbmenu-uk7pakf"
                      aria-expanded="false"
                      aria-haspopup="true"
                    >
                      신청과 조회
                    </button>
                    <!-- lnb-submenu-lv2 -->
                    <div class="lnb-submenu-lv2" id="lnbmenu-uk7pakf">
                      <button type="button" class="lnb-btn-tit">신청과 조회 바로가기</button>
                      <ul>
                        <li><a href="/guide/application" class="lnb-btn">신청서</a></li>
                        <li><a href="/guide/data-lookup" class="lnb-btn">조회</a></li>
                        <li><a href="/guide/multi-step" class="lnb-btn">단계 이동</a></li>
                      </ul>
                    </div>
                    <!-- //lnb-submenu-lv2 -->
                  </li>
                  <li class="lnb-subitem"><a href="/guide/faq" class="lnb-btn lnb-link">질문 모음</a></li>
                  <li class="lnb-subitem"><a href="/guide/getting-started" class="lnb-btn lnb-link">설치</a></li>
                </ul>
              </div>
              <!-- //lnb-submenu -->
            </li>
          </ul>
          <!-- //lnb-list -->
        </nav>
        <div class="contents">
          <KrdsBreadcrumb :items="[{ text: '홈' }, { text: '컴포넌트' }]" />
          <div class="page-title-wrap" v-bind="titleAttrs">
            <h1 class="h-tit">page title</h1>
            <div class="krds-drop-wrap h-tit-drop">
              <button type="button" class="h-tit drop-btn" aria-expanded="false">page title</button>
              <div class="drop-menu" style="display: none">
                <div class="drop-in">
                  <ul class="drop-list">
                    <li>
                      <a href="/guide/ai" class="item-link">AI 문서</a>
                    </li>
                    <li>
                      <a href="/components/input" class="item-link">입력 필드</a>
                    </li>
                    <li>
                      <a href="/components/select" class="item-link">선택 상자</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <KrdsFooter>
      <template #top>
        <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
        <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
        <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
        <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
      </template>

      <template #logo>
        <span v-sr-only>KRDS - Korea Design System</span>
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
  </KrdsLayout>
</template>
