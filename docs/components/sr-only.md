<script setup>
import Basic from './demos/sr-only/Basic.vue'
</script>

# 숨긴 콘텐츠 v-sr-only

Vue의 `v-sr-only` 디렉티브는 요소에 `sr-only` 클래스를 적용해 화면 낭독기용 설명을 남깁니다.

## 기본

`v-sr-only`를 단 요소에 KRDS `.sr-only` 클래스가 붙어 화면에서는 보이지 않고 스크린 리더로만 읽힙니다. 아래 예제의 가운데 문장은 화면에 표시되지 않습니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/sr-only/Basic.vue

## 사용법

플러그인을 등록(`app.use(KrdsVue)`)하면 `v-sr-only`가 전역 디렉티브로 등록됩니다. 패키지에서 `vSrOnly`를 따로 export하지 않으므로, 플러그인 없이 컴포넌트만 개별 import해 쓸 때는 요소에 `class="sr-only"`를 직접 지정합니다.

| 사용                | 동작                                   |
| ------------------- | -------------------------------------- |
| `v-sr-only`         | 요소에 `.sr-only` 클래스를 추가합니다. |
| `v-sr-only="true"`  | `v-sr-only`와 같습니다.                |
| `v-sr-only="false"` | 클래스를 추가하지 않습니다.            |

바인딩 값이 바뀌면 그에 맞춰 클래스를 추가하거나 제거하고, 요소가 언마운트되면 클래스를 제거합니다.

## 화면에서 숨긴 문구가 두 번 읽히면 어떻게 하나요? {#usage-tip}

이미 보이는 이름과 숨긴 설명이 같은지 확인하세요. 아이콘만 있는 [버튼](/components/button)에는 동작을 한 번만 읽도록 이름을 하나의 방식으로 제공합니다.

## Vue에서 전역 플러그인 없이 숨긴 문구를 넣으려면? {#implementation}

KRDS 스타일을 가져온 뒤 `<span class="sr-only">검색</span>`을 사용합니다. `v-sr-only`를 사용할 경우에는 디렉티브 등록을 확인하세요.
