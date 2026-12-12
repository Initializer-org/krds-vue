<script setup>
import Basic from './demos/toggle-switch/Basic.vue'
import Sizes from './demos/toggle-switch/Sizes.vue'
</script>

# 토글 스위치 Toggle switch

`KrdsToggleSwitch`의 `v-model`로 알림 설정을 켜고 끄며 `label`로 설정 이름을 표시합니다.

## 기본

`v-model`로 켜짐 상태(`boolean`)를 연결하고, `label`로 스위치 이름을 표시합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/toggle-switch/Basic.vue

## 크기

<div class="demo vp-raw"><Sizes /></div>

<<< ./demos/toggle-switch/Sizes.vue

## 스위치를 바꾸면 바로 저장해야 하나요? {#usage-tip}

즉시 적용되는 설정에 사용하고 저장 요청이 실패하면 원래 값으로 복구한 뒤 이유를 알려 주세요. 제출할 때 한꺼번에 반영하는 항목에는 [체크박스](/components/checkbox)가 어울립니다.

## Vue에서 저장 실패 시 스위치를 되돌리려면? {#implementation}

마지막으로 저장한 값을 별도 `ref`에 둡니다. 요청이 실패하면 이 값을 `v-model`에 복원하고, 저장 성공 시에만 기준값을 바꿉니다.

## API

## KrdsToggleSwitch

<ComponentApi name="KrdsToggleSwitch" />
