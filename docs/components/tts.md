<script setup>
import Basic from './demos/tts/Basic.vue'
import IconOnly from './demos/tts/IconOnly.vue'
import Sizes from './demos/tts/Sizes.vue'
import IconTypes from './demos/tts/IconTypes.vue'
import Disabled from './demos/tts/Disabled.vue'
</script>

# 음성 지원 TTS

`KrdsTts`에 `text`로 읽을 문장을 전달하면 한국어 음성을 재생하고 같은 버튼으로 중지할 수 있습니다.

## 기본

버튼을 누르면 `text`를 한국어(`ko-KR`)로 읽고, 읽는 동안 정지 아이콘으로 바뀌어 다시 누르면 멈춥니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/tts/Basic.vue

## 아이콘만

`label`이 없으면 아이콘만 표시되므로 `aria-label`로 버튼 이름을 제공합니다.

<div class="demo vp-raw"><IconOnly /></div>

<<< ./demos/tts/IconOnly.vue

## 크기

<div class="demo vp-raw"><Sizes /></div>

<<< ./demos/tts/Sizes.vue

## 아이콘 타입

<div class="demo vp-raw"><IconTypes /></div>

<<< ./demos/tts/IconTypes.vue

## 비활성화

<div class="demo vp-raw"><Disabled /></div>

<<< ./demos/tts/Disabled.vue

## 읽어 주기 기능이 있으면 화면 낭독기용 설명을 생략해도 되나요? {#usage-tip}

읽어 주기는 지정한 문장만 재생합니다. 아이콘의 이름이나 조작 안내는 [숨긴 콘텐츠](/components/sr-only) 등으로 별도 제공해 키보드와 화면 낭독기로도 확인할 수 있게 합니다.

## Vue에서 화면의 최신 문장을 읽게 하려면? {#implementation}

화면과 `KrdsTts`의 `:text`에 같은 `computed` 값을 연결합니다. 버튼 레이블은 문장과 구분해 ‘안내 듣기’처럼 짧게 씁니다.

## API

## KrdsTts

<ComponentApi name="KrdsTts" />
