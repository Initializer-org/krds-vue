<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsPanel, KrdsTabs } from '@krds.ui/vue'

  const open = ref(false)
  const activeTab = ref('tutorial')
  const tabs = [
    { id: 'help', label: '도움' },
    { id: 'tutorial', label: '따라하기' }
  ]
</script>

<template>
  <KrdsPanel v-model="open">
    <KrdsTabs v-model="activeTab" :tabs="tabs">
      <template #help>
        <h3 class="sr-only">도움</h3>
        <div class="help-conts-area-inner">
          <!-- 도움말 -->
          <div class="conts-area help-conts">
            <div class="conts-wrap">
              <h4 class="help-title">
                신청서 작성 안내
                <span class="krds-btn medium icon">
                  <span class="sr-only">도움말</span>
                  <i class="svg-icon ico-help"></i>
                </span>
              </h4>
              <div class="conts-desc">
                <p>신청서 작성 예제로 기본 입력 방법을 확인하고, 다단계 예제에서 입력 내용을 다시 확인하고 수정하는 방법을 익혀 보세요.</p>
              </div>
              <ul class="link-list">
                <li>
                  <a href="/guide/application" target="_blank" title="새 창 열림" class="krds-btn xsmall link basic">
                    신청서 작성 예제
                    <i class="svg-icon ico-go"></i>
                  </a>
                </li>
                <li>
                  <a href="/guide/multi-step" target="_blank" title="새 창 열림" class="krds-btn xsmall link basic">
                    다단계 작성 예제
                    <i class="svg-icon ico-go"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div class="conts-area related-service">
            <div class="conts-wrap">
              <h4 class="help-title">관련서비스/민원</h4>
              <ul class="link-list">
                <li>
                  <a href="/guide/login" class="krds-btn xsmall link basic">
                    로그인 실습
                    <i class="svg-icon ico-angle right"></i>
                  </a>
                </li>
                <li>
                  <a href="/guide/data-lookup" class="krds-btn xsmall link basic">
                    민원 조회 실습
                    <i class="svg-icon ico-angle right"></i>
                  </a>
                </li>
                <li>
                  <a href="/guide/application" class="krds-btn xsmall link basic">
                    민원 신청서
                    <i class="svg-icon ico-angle right"></i>
                  </a>
                </li>
              </ul>
            </div>
            <div class="conts-wrap">
              <h4 class="help-title">기타 문의/도움말</h4>
              <ul class="link-list">
                <li>
                  <a href="/guide/getting-started" class="krds-btn xsmall link basic">
                    설치 방법 확인하기
                    <i class="svg-icon ico-angle right"></i>
                  </a>
                </li>
                <li>
                  <a href="/guide/faq" class="krds-btn xsmall link basic">
                    <i class="svg-icon ico-faq"></i>
                    자주 묻는 질문 확인하기
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </template>
      <template #tutorial>
        <h3 class="sr-only">따라하기</h3>
        <div class="help-conts-area-inner">
          <div class="conts-area">
            <h4 class="help-title">
              <a href="/guide/application"> 신청인 정보 입력하기 </a>
            </h4>
            <ul class="coach-help-process">
              <li>
                <h4 class="tit current">Task 1: 이사 전에 살던 곳 주소 확인</h4>
                <div class="krds-disclosure conts-expand-area">
                  <button type="button" class="btn-conts-expand">전체 2단계</button>
                  <div class="expand-wrap">
                    <div class="expand-in">
                      <ul class="krds-info-list decimal">
                        <li>단계1 : 주소조회</li>
                        <li>단계2 : 조회 결과 확인</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <h4 class="tit">Task 2: 이사 갈 가족 구성원 선택하기</h4>
                <div class="krds-disclosure conts-expand-area">
                  <button type="button" class="btn-conts-expand">전체 1단계</button>
                  <div class="expand-wrap">
                    <div class="expand-in">
                      <ul class="krds-info-list decimal">
                        <li>단계1 : 주소조회</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div class="help-panel-action">
            <button type="button" class="krds-btn medium secondary coach-btn-stop">그만 따라하기</button>
          </div>
        </div>
      </template>
    </KrdsTabs>
  </KrdsPanel>
</template>
