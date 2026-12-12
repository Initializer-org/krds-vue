<script setup>
import Basic from './demos/language-switcher/Basic.vue'
import External from './demos/language-switcher/External.vue'
</script>

# 언어 변경 Language switcher

`KrdsLanguageSwitcher`의 `v-model`로 선택된 언어 코드를 받아 Vue 앱의 번역 설정과 연결합니다.

## 기본

선택한 언어 코드가 `v-model`에 담깁니다. `prev-item` 슬롯으로 목록 위에 현재 언어를 표시할 수 있습니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/language-switcher/Basic.vue

## 외부 페이지 이동

`type="external"`이면 각 언어가 `url`로 새 창에서 이동하는 링크가 됩니다.

<div class="demo vp-raw"><External /></div>

<<< ./demos/language-switcher/External.vue

## 언어를 선택하면 본문도 자동으로 번역되나요? {#usage-tip}

언어 선택 후 번역 리소스를 바꾸거나 대응하는 언어별 경로로 이동하는 처리는 앱에서 합니다. [헤더](/components/header)와 본문, 문서의 `lang` 값도 함께 갱신하세요.

## Vue에서 선택한 언어로 앱 언어를 바꾸려면? {#implementation}

`v-model`에 연결한 언어 코드를 `watch`로 관찰합니다. 번역 리소스를 불러온 뒤 같은 코드로 앱의 로케일과 문서 언어를 갱신합니다.

## API

## KrdsLanguageSwitcher

<ComponentApi name="KrdsLanguageSwitcher" />
