<script setup lang="ts">
  import { KrdsInPageNavigation } from '@krds.ui/vue'

  const items = [
    { href: '#section_01', text: '실습 개요' },
    { href: '#section_02', text: '로그인' },
    { href: '#section_03', text: '신청서 작성' },
    { href: '#section_04', text: '서류 첨부' },
    { href: '#section_05', text: '입력 내용 확인' },
    { href: '#section_06', text: '신청 확인' },
    { href: '#section_07', text: '신청 내역 조회' }
  ]
</script>

<template>
  <div id="wrap" class="g-wrap scroll-up">
    <div id="container" class="krds-in-page-navigation-type">
      <div class="inner in-between">
        <div class="contents">
          <KrdsInPageNavigation title="민원 신청 실습" caption="이 페이지의 구성" :items="items">
            <template #action>
              <a href="/guide/multi-step" class="krds-btn medium primary">단계별 신청 실습</a>
              <p class="quick-info">실습용 화면으로 실제 신청은 접수되지 않습니다.</p>
            </template>
          </KrdsInPageNavigation>

          <div>
            <section id="section_01" style="min-height: 80vh; padding: 2rem">
              <h2 class="sec-tit">실습 개요</h2>
              <p>민원 신청서를 작성하고 제출하기 전에 입력한 정보를 확인하는 과정을 연습합니다.</p>
              <p>실제 개인정보 대신 가상의 이름과 연락처를 사용하세요.</p>
            </section>
            <section id="section_02" style="min-height: 80vh; padding: 2rem">
              <h2 class="sec-tit">로그인</h2>
              <p>휴대폰 인증 또는 간편인증을 선택합니다.</p>
              <p>로그인 실습에서 아이디에 demo를 입력하고 선택한 인증 수단이 결과에 표시되는지 확인합니다.</p>
            </section>
            <section id="section_03" style="min-height: 80vh; padding: 2rem">
              <h2 class="sec-tit">신청서 작성</h2>
              <p>발급 용도에 기관 제출을 입력합니다.</p>
              <p>수령 방법을 선택하고 약관 동의 항목을 확인합니다.</p>
            </section>
            <section id="section_04" style="min-height: 80vh; padding: 2rem">
              <h2 class="sec-tit">서류 첨부</h2>
              <p>첨부할 파일의 형식과 크기를 확인합니다.</p>
              <p>전송이 끝나면 첨부 목록에 파일 이름과 완료 상태가 표시됩니다.</p>
            </section>
            <section id="section_05" style="min-height: 80vh; padding: 2rem">
              <h2 class="sec-tit">입력 내용 확인</h2>
              <p>발급 용도와 수령 방법을 다시 읽어 보세요.</p>
              <p>변경하려면 이전 단계를 선택하세요. 내용을 수정한 후 다시 다음 단계로 이동합니다.</p>
            </section>
            <section id="section_06" style="min-height: 80vh; padding: 2rem">
              <h2 class="sec-tit">신청 확인</h2>
              <p>신청 확인을 누르면 실습 완료 메시지가 표시됩니다.</p>
              <p>다시 시작을 누르면 입력한 내용이 초기화됩니다.</p>
            </section>
            <section id="section_07" style="min-height: 80vh; padding: 2rem">
              <h2 class="sec-tit">신청 내역 조회</h2>
              <p>조회 실습에서 민원명으로 검색합니다.</p>
              <p>검색 결과를 표나 카드로 바꾸고 다음 페이지의 항목을 확인합니다.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
