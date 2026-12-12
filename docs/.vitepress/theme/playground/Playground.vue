<script setup lang="ts">
  import { onMounted, onBeforeUnmount, ref } from 'vue'
  import {
    KrdsBreadcrumb,
    KrdsFooter,
    KrdsIdentifier,
    KrdsInPageNavigation,
    KrdsLayout,
    KrdsSideNavigation,
    KrdsSkipLink
  } from '@krds.ui/vue'
  import { npmUrl } from './menu'
  import PlaygroundHeader from './PlaygroundHeader.vue'
  import Introduction from './Introduction.vue'
  import ContentSection from './ContentSection.vue'
  import FeedbackSection from './FeedbackSection.vue'
  import FormSection from './FormSection.vue'
  import HelpSection from './HelpSection.vue'
  import NavigationSection from './NavigationSection.vue'
  import './playground.css'

  const language = ref('ko')
  const sections = [
    { id: 'pg-form', label: '입력·선택', component: FormSection },
    { id: 'pg-feedback', label: '피드백', component: FeedbackSection },
    { id: 'pg-help', label: '도움', component: HelpSection },
    { id: 'pg-content', label: '레이아웃 및 표현', component: ContentSection },
    { id: 'pg-navigation', label: '탐색·액션', component: NavigationSection }
  ]
  const links = sections.map(({ id, label }) => ({ href: '#' + id, text: label }))
  const main = ref<HTMLElement>()

  onMounted(() => {
    const root = main.value!.closest<HTMLElement>('.krds-playground')!
    const header = root.querySelector<HTMLElement>('#krds-header')!
    const masthead = root.querySelector<HTMLElement>('#krds-masthead')!
    const items = root.querySelectorAll<HTMLAnchorElement>('.krds-side-navigation a')
    const targets = links.map(link => root.querySelector(link.href)!)
    root.querySelector('.in-page-navigation-list')?.setAttribute('aria-label', '이 페이지의 구성')
    let current = -1
    function update() {
      const threshold = Math.max(header.getBoundingClientRect().height + 40, window.innerHeight * 0.25)
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const index = bottom
        ? targets.length - 1
        : Math.max(0, targets.filter(section => section.getBoundingClientRect().top <= threshold).length - 1)
      if (index === current) return
      // KrdsSideNavigation은 하위 메뉴가 없는 링크에 현재 위치를 지정하는 속성이 없다.
      items[current]?.removeAttribute('aria-current')
      items[current]?.classList.remove('selected')
      items[index].setAttribute('aria-current', 'location')
      items[index].classList.add('selected')
      current = index
    }

    function measure() {
      const zoom = Number(getComputedStyle(document.body).zoom) || 1
      root.style.setProperty('--pg-header', header.offsetHeight + 'px')
      root.style.setProperty('--pg-banner', masthead.offsetHeight + 'px')
      root.style.setProperty('--pg-height', window.innerHeight / zoom + 'px')
      update()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    observer.observe(masthead)
    observer.observe(root)
    measure()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    onBeforeUnmount(() => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
    })
  })
</script>

<template>
  <KrdsLayout class="krds-playground vp-raw" :enable-scroll-detection="false">
    <KrdsSkipLink href="#container">본문 바로가기</KrdsSkipLink>
    <PlaygroundHeader v-model="language" />
    <main id="container" ref="main" tabindex="-1">
      <div class="inner in-between">
        <KrdsSideNavigation :model-value="links" title="플레이그라운드" aria-label="플레이그라운드 구성" />
        <div class="contents">
          <KrdsBreadcrumb
            :items="[
              { text: '홈', href: '/' },
              { text: '플레이그라운드', href: '/playground' }
            ]"
          />
          <Introduction :language="language" />
          <KrdsInPageNavigation caption="이 페이지의 구성" :items="links" />
          <section v-for="section in sections" :id="section.id" :key="section.id" class="pg-part" :aria-labelledby="`${section.id}-title`">
            <h2 :id="`${section.id}-title`" class="sec-tit">{{ section.label }}</h2>
            <component :is="section.component" />
          </section>
        </div>
      </div>
    </main>
    <KrdsFooter>
      <template #content>
        <div class="f-info">
          <p class="pg-footer-logo"><img src="/logo.svg" alt="" width="32" height="32" />KRDS Vue</p>
          <p>Initializer Team · @krds.ui/vue · MIT 라이선스</p>
        </div>
        <div class="f-link">
          <div class="link-go">
            <a
              href="https://github.com/Initializer-org/krds-vue"
              class="krds-btn medium text"
              target="_blank"
              rel="noopener"
              title="새 창 열림"
              >GitHub <i class="svg-icon ico-angle right" aria-hidden="true"></i
            ></a>
            <a :href="npmUrl" class="krds-btn medium text" target="_blank" rel="noopener" title="새 창 열림"
              >npm 패키지 <i class="svg-icon ico-angle right" aria-hidden="true"></i
            ></a>
          </div>
        </div>
      </template>
      <template #bottom>
        <div class="f-btm-text">
          <div class="f-menu">
            <a href="/">KRDS Vue 문서</a>
            <a href="/guide/getting-started">시작하기</a>
            <a href="https://github.com/Initializer-org/krds-vue/blob/main/CHANGELOG.md">변경 기록</a>
            <a href="https://github.com/Initializer-org/krds-vue/blob/main/LICENSE">라이선스</a>
            <a href="https://www.krds.go.kr/html/site/index.html">KRDS 공식 누리집</a>
          </div>
          <p class="f-copy">© 2026 Initializer Team.</p>
        </div>
        <KrdsIdentifier>이 누리집은 KRDS Vue 예시 누리집입니다.</KrdsIdentifier>
      </template>
    </KrdsFooter>
  </KrdsLayout>
</template>
