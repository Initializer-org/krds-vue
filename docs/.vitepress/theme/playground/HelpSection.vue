<script setup lang="ts">
  import { nextTick, onMounted, ref, watch } from 'vue'
  import {
    KrdsAccordionGroup,
    KrdsAccordionItem,
    KrdsButton,
    KrdsCoachMark,
    KrdsContextualHelp,
    KrdsPanel,
    KrdsTooltip
  } from '@krds.ui/vue'

  const panelHost = ref<HTMLElement>()
  const panelOpen = ref(false)
  const trigger = () => panelHost.value?.querySelector<HTMLButtonElement>('.btn-help-panel.expand')
  onMounted(() => {
    const content = panelHost.value!.querySelector<HTMLElement>('.krds-help-panel')!
    content.id = 'pg-help-panel'
    content.setAttribute('role', 'complementary')
    content.setAttribute('aria-label', '신청서 작성 도움말')
    trigger()?.setAttribute('aria-label', '신청서 도움말')
    trigger()?.setAttribute('aria-controls', content.id)
    trigger()?.setAttribute('aria-expanded', 'false')
  })

  watch(
    panelOpen,
    open => {
      trigger()?.setAttribute('aria-expanded', String(open))
      if (open) panelHost.value?.querySelector<HTMLButtonElement>('.fold')?.focus({ preventScroll: true })
    },
    { flush: 'post' }
  )

  function togglePanel(open: boolean) {
    panelOpen.value = open
    if (!open) trigger()?.focus()
  }
  function closeOutside(event: FocusEvent) {
    const next = event.relatedTarget
    if (next instanceof Node && !panelHost.value?.contains(next)) panelOpen.value = false
  }

  const coachStep = ref<number | null>(null)
  const coachSteps = [
    { id: 1, title: '필수 항목 입력', description: '이름을 입력하고 신청 유형을 선택하세요. 예시에는 가상의 정보를 사용하세요.' },
    { id: 2, title: '서류 첨부', description: '파일 선택을 누르거나 예시 파일을 끌어 놓으세요. 첨부한 파일은 삭제할 수 있습니다.' },
    {
      id: 3,
      title: '신청 내용 확인',
      description: '동의 항목을 체크하고 예시 신청하기를 누르세요. 아래 버튼을 누르면 신청서로 이동합니다.'
    }
  ]
  const guide = ref<HTMLElement>()
  watch(
    coachStep,
    step => {
      if (!step) return
      const heading = guide.value?.querySelector<HTMLElement>('.coach-tit')
      if (heading) {
        heading.tabIndex = -1
        heading.focus()
      }
    },
    { flush: 'post' }
  )

  async function end(goToForm = false) {
    if (!coachStep.value) return
    coachStep.value = null
    await nextTick()
    document.getElementById(goToForm ? 'pg-name' : 'pg-start')?.focus()
  }
  const openFaq = ref<string>()
  const toggleFaq = (id: string) => (openFaq.value = openFaq.value === id ? undefined : id)
</script>

<template>
  <h3 class="sr-only">신청서 도움말</h3>
  <div class="pg-row">
    <KrdsTooltip tooltip-content="예시 화면에서는 본인 인증이나 실제 민원 신청을 진행하지 않습니다.">본인 인증 안내</KrdsTooltip>
    <div class="pg-context">
      수령 방법
      <KrdsContextualHelp tooltip-title="수령 방법 안내" position="bottom center">
        <p>예시 신청서에서 온라인, 우편, 방문 중 한 가지를 선택할 수 있습니다. 실제 서류는 발송되지 않습니다.</p>
      </KrdsContextualHelp>
    </div>
    <div ref="panelHost" @focusout="closeOutside" @keydown.esc="togglePanel(false)">
      <KrdsPanel
        :model-value="panelOpen"
        @update:model-value="togglePanel"
        @click="($event.target as Element).id === 'pg-help-panel' && togglePanel(false)"
      >
        <div class="help-conts-area-inner">
          <div class="conts-area help-conts">
            <div class="conts-wrap">
              <h4 class="help-title">작성 전 확인하세요</h4>
              <p>이름, 신청 유형, 개인정보 수집·이용 동의는 필수입니다. 실제 개인정보 대신 예시를 사용하세요.</p>
              <p>신청이 되지 않으면 빨간색으로 표시된 항목을 확인하세요. 첨부 파일은 한 개당 10MB까지 선택할 수 있습니다.</p>
              <ul class="link-list">
                <li><a href="/components/file-upload" class="krds-btn small link basic">파일 업로드 예제 보기</a></li>
                <li><a href="/components/panel" class="krds-btn small link basic">도움 패널 문서 보기</a></li>
              </ul>
            </div>
          </div>
        </div>
      </KrdsPanel>
    </div>
  </div>

  <section class="pg-section" aria-labelledby="pg-coach-title" @keydown.esc="end()">
    <h3 id="pg-coach-title">신청서 작성 따라하기</h3>
    <KrdsButton
      id="pg-start"
      variant="secondary"
      size="medium"
      :aria-expanded="coachStep !== null"
      @click="coachStep = coachStep ? null : 1"
    >
      {{ coachStep ? '따라하기 닫기' : '따라하기 시작' }}
    </KrdsButton>
    <div v-if="coachStep" ref="guide" class="pg-coach" aria-live="polite">
      <h4 class="sr-only">신청서 작성 순서</h4>
      <KrdsCoachMark v-model="coachStep" :active-step="coachStep" :steps-data="coachSteps" @close="end()" />
      <KrdsButton v-if="coachStep === coachSteps.length" class="pg-coach-finish" size="small" @click="end(true)"
        >신청서 작성하기</KrdsButton
      >
    </div>
  </section>
  <section class="pg-section" aria-labelledby="pg-faq-title">
    <h3 id="pg-faq-title">자주 묻는 질문</h3>
    <KrdsAccordionGroup>
      <KrdsAccordionItem
        id="pg-demo"
        title="실제 민원을 신청할 수 있나요?"
        :heading-level="4"
        :open-item="openFaq"
        @toggle="toggleFaq"
        content="체험용 화면입니다. 입력한 정보와 첨부 파일은 저장하거나 전송하지 않습니다."
      />
      <KrdsAccordionItem id="pg-package" title="어떤 패키지를 설치하나요?" :heading-level="4" :open-item="openFaq" @toggle="toggleFaq">
        <template #content
          ><code>npm install @krds.ui/vue</code>로 설치합니다. <a href="/guide/getting-started">설치와 스타일 설정 보기</a></template
        >
      </KrdsAccordionItem>
    </KrdsAccordionGroup>
  </section>
</template>
