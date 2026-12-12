<script setup lang="ts">
  import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
  import {
    KrdsFormGroup,
    KrdsFormLabel,
    KrdsHeader,
    KrdsInput,
    KrdsLanguageSwitcher,
    KrdsMainMenu,
    KrdsMasthead,
    KrdsModal,
    KrdsResize
  } from '@krds.ui/vue'
  import { desktopMenu, mobileMenu, npmUrl, searchComponents } from './menu'
  import { introductions } from './introduction'

  const language = defineModel<string>({ required: true })
  const languages = introductions.map(({ code, name }) => ({ code, name }))
  const currentLanguage = computed(() => languages.find(item => item.code === language.value)?.name)
  const mobileMenuOpen = ref(false)
  const searchOpen = ref(false)
  const query = ref('')
  const results = computed(() => searchComponents(query.value))

  async function showSearch() {
    query.value = ''
    searchOpen.value = true
    // 모달의 기본 초점 처리가 끝난 뒤 검색 입력칸에 초점을 둔다.
    await nextTick()
    requestAnimationFrame(() => {
      if (searchOpen.value) document.getElementById('pg-query')?.focus()
    })
  }

  async function moveLanguage(event: KeyboardEvent) {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
    const host = event.currentTarget as HTMLElement
    const trigger = host.querySelector<HTMLButtonElement>('.drop-btn')!
    const open = trigger.getAttribute('aria-expanded') === 'true'
    if (!open && (event.key === 'Home' || event.key === 'End')) return
    event.preventDefault()
    if (!open) {
      trigger.click()
      await nextTick()
    }
    const items = Array.from(host.querySelectorAll<HTMLAnchorElement>('.item-link'))
    const index = items.indexOf(event.target as HTMLAnchorElement)
    let next = languages.findIndex(item => item.code === language.value)
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = items.length - 1
    else if (index >= 0) next = (index + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length
    items[next]?.focus()
  }

  let originalZoom = ''
  onMounted(() => {
    originalZoom = document.body.style.zoom
  })
  onBeforeUnmount(() => {
    document.body.style.zoom = originalZoom
  })
</script>

<template>
  <KrdsMasthead role="region" aria-label="예시 누리집 안내">이 누리집은 KRDS Vue 컴포넌트로 만든 예시 누리집입니다.</KrdsMasthead>
  <KrdsHeader class="sample">
    <template #utility>
      <ul class="utility-list">
        <li class="pg-home"><a href="/" class="krds-btn small text">KRDS Vue 문서로 돌아가기</a></li>
        <li>
          <KrdsLanguageSwitcher v-model="language" :language-list="languages" @keydown="moveLanguage">
            <span class="sr-only">안내 언어</span>{{ ' ' + currentLanguage }}
            <template #prev-item>
              <p class="current-laguage"><span>플레이그라운드 소개 언어</span><strong>{{ currentLanguage }}</strong></p>
            </template>
          </KrdsLanguageSwitcher>
        </li>
        <li><KrdsResize /></li>
      </ul>
    </template>
    <template #branding>
      <h2 class="logo">
        <a href="/playground" class="pg-brand"><img src="/logo.svg" alt="" width="48" height="48" /><span>KRDS Vue</span></a>
      </h2>
      <div class="header-actions">
        <button type="button" class="btn-navi sch" aria-haspopup="dialog" title="컴포넌트 검색" @click="showSearch">
          <span>컴포넌트 찾기</span>
        </button>
        <button
          type="button"
          class="btn-navi all"
          aria-controls="mobile-nav"
          :aria-expanded="mobileMenuOpen"
          @click="mobileMenuOpen = true"
        >
          전체메뉴
        </button>
      </div>
    </template>
    <template #navigation><KrdsMainMenu :items="desktopMenu" /></template>
    <template #mobileNavigation>
      <KrdsMainMenu v-model:open="mobileMenuOpen" variant="mobile" :items="mobileMenu">
        <template #header>
          <div class="gnb-utils">
            <a :href="npmUrl" target="_blank" rel="noopener" title="새 창 열림" class="krds-btn small text">npm 패키지</a>
          </div>
        </template>
      </KrdsMainMenu>
    </template>
  </KrdsHeader>
  <KrdsModal v-model="searchOpen" modal-id="pg-search">
    <template #title>컴포넌트 찾기</template>
    <KrdsFormGroup>
      <KrdsFormLabel for="pg-query">컴포넌트 이름 또는 분류</KrdsFormLabel>
      <KrdsInput id="pg-query" v-model="query" type="search" placeholder="예: 버튼, FileUpload, 탐색" />
    </KrdsFormGroup>
    <p role="status">
      {{ results.length ? '검색 결과 ' + results.length + '개' : '검색 결과가 없습니다. 다른 이름이나 분류를 입력해 보세요.' }}
    </p>
    <ul aria-label="컴포넌트 검색 결과">
      <li v-for="item in results" :key="item.href">
        <a :href="item.href">{{ item.text }} <span>{{ item.category }}</span></a>
      </li>
    </ul>
    <template #footer><a class="krds-btn medium tertiary" href="/components/">전체 컴포넌트 보기</a></template>
  </KrdsModal>
</template>
