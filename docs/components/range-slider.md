---
title: 범위 슬라이더 Range Slider로 음량 조절하기
description: 'Vue 3에서 KrdsRangeSlider의 숫자 v-model에 음량을 연결하세요. 0부터 100까지 10씩 조절하고 value-text로 퍼센트를 표시하는 예제를 실행할 수 있습니다.'
---

<script setup>
import Basic from './demos/range-slider/Basic.vue'
import ValueEnd from './demos/range-slider/ValueEnd.vue'
</script>

# 범위슬라이드 Range slider

Vue 범위 슬라이더 `KrdsRangeSlider`는 `min`과 `max` 사이의 숫자 하나를 선택합니다. 음량을 조절할 때는 `v-model`에 숫자를 저장하고 `value-text`에서만 %를 붙이세요.

## 슬라이더 끝에 선택 값

`volume`을 `ref(50)`으로 만들고 `:step="10"`을 지정합니다. 기본 범위는 0부터 100까지입니다. `value-position="end"`를 주면 선택 값을 말풍선 대신 슬라이더 오른쪽 끝에 표시합니다. 손가락으로 끄는 동안에도 값이 가려지지 않습니다.

<div class="demo vp-raw"><ValueEnd /></div>

<<< ./demos/range-slider/ValueEnd.vue

## Vue 범위 슬라이더로 음량을 10%씩 바꾸려면? {#volume-step}

위 예제의 `volume`은 숫자 `50`에서 시작합니다. [step](/components/range-slider?tab=api#api-krds-range-slider-prop-step)을 `10`으로 지정하면 오른쪽 화살표를 한 번 눌렀을 때 값은 `60`이 되고, [valueText](/components/range-slider?tab=api#api-krds-range-slider-prop-value-text)가 이를 `60%`로 읽고 표시합니다. 저장할 때는 단위가 붙지 않은 `volume.value`를 사용하세요.

## 최솟값과 최댓값을 동시에 고를 수 있나요? {#two-values}

`min`과 `max`는 선택 가능한 경계를 정합니다. 이 슬라이더의 손잡이는 하나입니다. 가격 구간처럼 시작과 끝을 각각 저장하려면 [숫자 입력 필드](/components/input) 두 개를 사용하고 시작값이 끝값을 넘지 않는지 확인하세요.

## 기본

`v-model`로 값(`number`)을 연결하고 `label`로 어떤 값을 고르는지 안내합니다. `min`(기본 0)·`max`(기본 100)·`step`(기본 1)으로 범위와 단계를 정하고, `value-text`로 값을 글자로 바꿉니다. 바꾼 글자는 핸들 위 말풍선, 트랙 아래 범위 값, 화면낭독기가 읽는 값(`aria-valuetext`)에 함께 쓰입니다. 단계가 20개 이하이면 트랙에 단계 눈금이 표시됩니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/range-slider/Basic.vue

## 사용 지침

- 볼륨·밝기·글자 크기처럼 정확한 값보다 상대적인 값이 중요할 때 씁니다. 정확한 수치를 입력해야 하면 [텍스트 입력 필드](./input)를, 단계가 몇 개뿐이면 [라디오 버튼](./radio)을 씁니다.
- 단계는 전체 범위의 10~20%로 정합니다. 너무 세밀하면 고르기 어렵습니다.
- 말풍선은 항상 핸들 위 가운데에 표시되어, 값 글자가 길면 양 끝에서 슬라이더 밖으로 조금 나갈 수 있습니다. 화면 끝에 붙여 쓸 때는 양옆에 여백을 둡니다.
- 레이블은 생략하지 않습니다. 화면에서 숨겨야 하면 `hide-label`을 지정합니다(화면낭독기는 읽음).

## 접근성

- 기본 `<input type="range">`라 핸들을 끌거나 트랙을 눌러 값을 바꾸고, 키보드로는 <kbd>←</kbd>/<kbd>→</kbd>(또는 <kbd>↓</kbd>/<kbd>↑</kbd>)로 한 단계씩, <kbd>Home</kbd>/<kbd>End</kbd>로 최솟값/최댓값을 고릅니다.
- `value-text`를 주면 화면낭독기가 숫자 대신 바꾼 글자(예: `조금 크게`, `50%`)를 읽습니다.
- 키보드 초점은 핸들 둘레에 표시됩니다.

## 정확한 값을 입력해야 할 때도 슬라이더가 적합한가요? {#usage-tip}

글자 크기나 밝기처럼 결과를 보며 조절할 때 유용합니다. 정확한 금액을 지정해야 한다면 [입력 필드](/components/input)를 함께 두고 양쪽 값을 동기화하세요.

## Vue에서 숫자에 단위를 붙여 읽어 주려면? {#implementation}

`:value-text`에 `v => v + '%'` 같은 함수를 전달합니다. `v-model`에는 숫자를 유지하고 설명에만 단위를 붙이세요.

## API

## KrdsRangeSlider

<ComponentApi name="KrdsRangeSlider" />
