---
title: Vue 3 설치와 첫 버튼 예제, Nuxt 설정
description: '@krds.ui/vue 설치부터 스타일 적용과 KrdsButton 렌더링까지 한 파일로 확인하세요. Vue 3.5에서 개별 import와 전역 등록을 비교하고 Nuxt 설정도 확인할 수 있습니다.'
---

# KRDS Vue 설치와 시작하기

Vue 3.5 이상에서는 `npm install @krds.ui/vue`로 설치하고 `@krds.ui/vue/style`을 한 번 불러오세요. `KrdsButton`을 직접 가져오면 전역 등록 없이 버튼을 표시할 수 있습니다.

## 설치

Vue 지원 범위는 `^3.5.0`(3.5.0 이상, 4.0.0 미만)입니다.

::: code-group

```sh [npm]
npm install @krds.ui/vue
```

```sh [pnpm]
pnpm add @krds.ui/vue
```

```sh [yarn]
yarn add @krds.ui/vue
```

:::

## 전역 등록 없이 첫 버튼을 표시하려면? {#first-button}

Vite로 만든 Vue 프로젝트의 `App.vue`에 다음 코드를 넣으세요. ‘신청하기’ 버튼에 색상과 여백이 보이면 스타일도 적용된 것입니다.

```vue
<script setup lang="ts">
  import { KrdsButton } from '@krds.ui/vue'
  import '@krds.ui/vue/style'
</script>

<template>
  <KrdsButton variant="primary">신청하기</KrdsButton>
</template>
```

앱 전체에서 사용할 때는 스타일 import를 `main.ts`로 옮기세요. [버튼 크기와 종류](/components/button)를 바꾸거나 [Nuxt 설정](#nuxt)으로 이어갈 수 있습니다.

## 스타일

앱 진입점에서 스타일을 불러왔다면 개별 컴포넌트에서는 생략하세요. CSS 안의 아이콘 URL은 패키지의 `dist/img` 자산을 기준으로 상대 경로를 사용합니다.

```ts
import '@krds.ui/vue/style'
```

## 전역 플러그인 등록

```ts
import { createApp } from 'vue'
import KrdsVue from '@krds.ui/vue'
import '@krds.ui/vue/style'
import App from './App.vue'

createApp(App).use(KrdsVue).mount('#app')
```

특정 컴포넌트만 전역 등록할 수도 있습니다.

```ts
app.use(KrdsVue, {
  components: ['KrdsButton', 'KrdsInput', 'KrdsModal']
})
```

전역 등록한 컴포넌트의 템플릿 타입 검사·자동완성(Volar/vue-tsc)을 쓰려면 `tsconfig.json`에 전역 타입을 추가합니다. 전체 컴포넌트와 `v-sr-only`, `$krds`가 전역으로 선언되므로 일부만 등록했다면 등록하지 않은 컴포넌트 사용에 주의하세요.

```json
{
  "compilerOptions": {
    "types": ["@krds.ui/vue/global"]
  }
}
```

WebStorm 등 JetBrains IDE는 이 설정 대신 패키지에 든 `web-types.json`으로 전역 컴포넌트를 인식하므로 따로 설정할 것이 없습니다.

## 개별 컴포넌트 import

전역 등록이 필요 없다면 필요한 컴포넌트만 가져옵니다. 이 문서의 예제도 모두 이 방식으로 작성되어 있어 그대로 복사해 쓸 수 있습니다.

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import { KrdsButton, KrdsFormGroup, KrdsFormLabel, KrdsInput } from '@krds.ui/vue'

  const name = ref<string | number>('')
</script>

<template>
  <KrdsFormGroup>
    <KrdsFormLabel for="name">이름</KrdsFormLabel>
    <KrdsInput id="name" v-model="name" placeholder="이름을 입력하세요" required />
  </KrdsFormGroup>

  <KrdsButton variant="primary" size="medium">확인</KrdsButton>
</template>
```

## Nuxt

서버 렌더링을 지원합니다. 스타일은 `nuxt.config.ts`에 추가하고, 플러그인에서 등록합니다.

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['@krds.ui/vue/style']
})
```

```ts
// plugins/krds.ts (Nuxt 4 기본 구조에서는 app/plugins/krds.ts)
import KrdsVue from '@krds.ui/vue'

export default defineNuxtPlugin(nuxtApp => {
  nuxtApp.vueApp.use(KrdsVue)
})
```

Nuxt는 tsconfig를 자동 생성하므로, 전역 타입은 프로젝트의 `.d.ts` 파일에 참조를 추가합니다.

```ts
// types/krds.d.ts
/// <reference types="@krds.ui/vue/global" />
```

## 예제 프로젝트

이 문서의 설정(플러그인 등록, 스타일, 전역 타입)을 담은 Vite + Vue 3 + TypeScript 예제가 저장소의 [`examples/vite`](https://github.com/Initializer-org/krds-vue/tree/main/examples/vite)에 있습니다. [StackBlitz에서 바로 열어](https://stackblitz.com/github/Initializer-org/krds-vue/tree/main/examples/vite) 볼 수도 있습니다.

## TypeScript

컴포넌트 props와 공통 타입을 패키지 루트에서 가져올 수 있습니다.

```ts
import type { KrdsButtonProps, Size } from '@krds.ui/vue'

const size: Size = 'medium'

const buttonProps: KrdsButtonProps = {
  variant: 'primary',
  size,
  disabled: false
}
```

## 스타일과 테마

KRDS Vue 스타일은 CSS custom properties를 기반으로 합니다. 토큰 값을 조정해야 한다면 원본 CSS를 수정하지 말고 애플리케이션 CSS에서 필요한 변수만 재선언합니다.

```css
:root {
  --krds-color-light-primary-50: #256ef4;
}
```

컬러 모드는 루트 요소의 `data-krds-mode` 속성으로 전환합니다. 이 문서 사이트 상단의 화면 모드 버튼도 같은 방식으로 고대비 모드를 켭니다.

```ts
document.documentElement.setAttribute('data-krds-mode', 'high-contrast')
```

- `light`: 기본 라이트 모드 (KRDS 공식 사이트의 "기본 (밝은 배경)")
- `high-contrast`: 고대비 모드 (KRDS 공식 사이트의 "선명하게 (어두운 배경)")
- `theme`: 사용자 시스템 설정에 따라 라이트/고대비 스타일 적용 (KRDS 공식 사이트의 "시스템 설정")

## 브라우저 지원

| 브라우저          | 지원 버전 |
| ----------------- | --------- |
| Chrome, Edge      | 111 이상  |
| Firefox           | 114 이상  |
| Safari (iOS 포함) | 16.4 이상 |

산출물에 폴리필은 포함하지 않습니다. Internet Explorer는 지원하지 않습니다.

설치 패키지 선택, Nuxt 사용, 전역 타입과 접근성 검증 범위는 [자주 묻는 질문](/guide/faq)에서 확인할 수 있습니다.

[민원 신청서 만들기](/guide/application)에서 입력 검증과 본인확인 수단 선택을 실습하고, [AI로 개발하기](/guide/ai)에서 예제와 API가 포함된 문서를 확인하세요.

## 설치 후 컴포넌트를 찾지 못하면 어떻게 하나요? {#troubleshooting}

`npm ls vue @krds.ui/vue`로 실제 버전을 확인하세요. Vue 3.5 이상 4 미만과 ESM 환경이 필요합니다. `Failed to resolve component`가 뜨면 사용하는 파일의 `script setup`에서 `KrdsButton`을 가져오거나 앱의 `mount` 전에 플러그인을 등록하세요.

다른 환경에서 옮겨 왔다면 [프레임워크별 패키지와 문서 범위](/guide/faq#component-coverage)를 먼저 비교하세요.

## 버튼에 스타일이 없거나 다른 CSS와 충돌하면 어떻게 하나요? {#style-conflicts}

앱 진입점 또는 Nuxt의 `css` 설정 중 한 곳에 `@krds.ui/vue/style`을 등록하세요. 아이콘만 비어 있으면 네트워크 탭에서 스타일시트가 참조하는 이미지 경로가 배포 뒤에도 열리는지 확인합니다.

개발자 도구에서 [버튼](/components/button)을 선택해 적용된 여백과 색상 규칙을 확인하세요. 전역 초기화 규칙이 덮어쓰면 적용 범위를 좁히고, 필요한 화면 안에서만 디자인 토큰을 조정합니다.

## 서버 렌더링과 브라우저의 첫 화면이 다르면 어떻게 하나요? {#ssr-check}

Nuxt에서 서버와 클라이언트가 같은 초기값을 그리는지 확인하세요. `window`와 `localStorage`는 `onMounted`에서 읽고, 플러그인은 양쪽에서 같은 컴포넌트를 등록하세요. [Nuxt 설정](#nuxt)과 비교한 뒤 페이지를 새로고침해서 확인합니다.

## 패키지 정보 {#package-info}

KRDS Vue(`@krds.ui/vue`)는 [KRDS(대한민국 정부 디자인 시스템)](https://www.krds.go.kr/html/site/index.html)를 Vue 3 + TypeScript 환경에서 사용할 수 있도록 구현한 컴포넌트 라이브러리입니다. 이 패키지는 **ESM 전용**이며 CommonJS `require()`는 지원하지 않습니다.

GitHub 저장소는 `Initializer-org/krds-vue`입니다. 설치할 npm 패키지는 [`@krds.ui/vue`](https://www.npmjs.com/package/@krds.ui/vue)입니다. [패키지 이름 구분하기](/guide/faq#package-names)

## 실습 예제

- [로그인 폼과 오류 처리](/guide/login)에서 중복 제출을 막고 입력 오류를 표시합니다.
- [데이터 조회와 재시도](/guide/data-lookup)에서 빈 결과와 통신 실패를 구분합니다.
- [다단계 신청서 만들기](/guide/multi-step)에서 이전 단계로 돌아가도 초안을 유지합니다.
