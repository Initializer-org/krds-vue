<script setup>
import Basic from './demos/checkbox/Basic.vue'
import Sizes from './demos/checkbox/Sizes.vue'
import Chip from './demos/checkbox/Chip.vue'
</script>

# 체크박스 Checkbox

`KrdsCheckbox`의 `v-model`에 불리언 값을 연결해 약관별 동의 여부를 관리하고 `description` 슬롯으로 조건을 설명합니다.

## 기본

`v-model`로 선택 상태(`boolean`)를 연결합니다. `description` 슬롯으로 부가 설명을 넣을 수 있고, `KrdsCheckArea`의 `column`으로 세로로 배치합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/checkbox/Basic.vue

## 사이즈

<div class="demo vp-raw"><Sizes /></div>

<<< ./demos/checkbox/Sizes.vue

## Chip

`chip`을 지정하면 칩 모양으로 표시됩니다. 칩 스타일에서는 `description` 슬롯이 표시되지 않습니다.

<div class="demo vp-raw"><Chip /></div>

<<< ./demos/checkbox/Chip.vue

## 동의 항목을 하나만 선택하게 하려면 어떻게 하나요? {#usage-tip}

여러 약관에 각각 동의할 때는 체크박스를 사용합니다. ‘동의함’과 ‘동의하지 않음’ 중 하나만 선택해야 하면 [라디오 버튼](/components/radio)으로 묶으세요.

## Vue에서 전체 동의를 어떻게 계산하나요? {#implementation}

각 `KrdsCheckbox`의 `v-model`을 별도로 두고 `computed`에서 모든 필수 항목이 참인지 확인합니다. 선택 약관은 필수 검증에서 제외하세요.

[실습에서 확인하기 — 필수 동의 검사와 이전 단계 복귀](/guide/multi-step)

## API

## KrdsCheckbox

<ComponentApi name="KrdsCheckbox" />

## KrdsCheckArea

<ComponentApi name="KrdsCheckArea" />
