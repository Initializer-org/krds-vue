<script setup>
import Basic from './demos/select/Basic.vue'
import Sizes from './demos/select/Sizes.vue'
import Sort from './demos/select/Sort.vue'
import Error from './demos/select/Error.vue'
</script>

# 셀렉트 Select

`KrdsSelect`에 `v-model`로 선택 값을 연결하고 `KrdsFormLabel`로 발급 용도처럼 항목의 이름을 표시합니다.

## 기본

`KrdsFormGroup`·`KrdsFormLabel`·`KrdsFormHint`와 함께 써서 레이블과 도움말을 연결합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/select/Basic.vue

## 사이즈

<div class="demo vp-raw"><Sizes /></div>

<<< ./demos/select/Sizes.vue

## 정렬 스타일

목록의 정렬 기준처럼 보이는 레이블 없이 쓰는 셀렉트입니다. `title`로 이름을 제공합니다.

<div class="demo vp-raw"><Sort /></div>

<<< ./demos/select/Sort.vue

## 에러 상태

<div class="demo vp-raw"><Error /></div>

<<< ./demos/select/Error.vue

## 선택지가 두세 개뿐이어도 목록을 펼쳐야 하나요? {#usage-tip}

옵션이 적고 비교가 중요하다면 [라디오 버튼](/components/radio)으로 모두 표시합니다. 지역 목록처럼 항목이 많아 공간을 차지할 때 선택 상자를 씁니다.

## Vue에서 기존 신청서의 선택 값을 복원하려면? {#implementation}

`:options`의 `value`와 일치하는 코드를 `v-model`에 넣습니다. 화면의 레이블을 저장하면 번역이나 문구 변경 후 일치하지 않을 수 있습니다.

[실습에서 확인하기 — 다단계 신청서와 입력값 유지](/guide/multi-step)

## API

## KrdsSelect

<ComponentApi name="KrdsSelect" />
