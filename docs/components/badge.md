<script setup>
import Basic from './demos/badge/Basic.vue'
import All from './demos/badge/All.vue'
import NumberBadge from './demos/badge/NumberBadge.vue'
</script>

# 배지 Badge

`KrdsBadge`의 기본 슬롯에 처리 상태를 넣고 `type`과 `color`로 테두리와 색을 정합니다.

## 기본

속성을 지정하지 않으면 `type="outline"`, `color="primary"`, `size="large"`로 표시됩니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/badge/Basic.vue

## 기본 전체

`type`(`outline`, `bg`, `bg-light`)과 `color`의 조합입니다. 행마다 `size`를 `large`, `medium`, `small`로 달리했습니다.

<div class="demo vp-raw"><All /></div>

<<< ./demos/badge/All.vue

## 넘버 배지

<div class="demo vp-raw"><NumberBadge /></div>

<<< ./demos/badge/NumberBadge.vue

## 처리 상태를 색만으로 구분해도 되나요? {#usage-tip}

색이 보이지 않아도 구분되도록 ‘접수’, ‘검토 중’, ‘반려’를 글자로 적으세요. [표](/components/table)에서는 상태 열에 배치하면 여러 건을 비교하기 쉽습니다.

## Vue에서 처리 결과에 따라 배지 색을 바꾸려면? {#implementation}

`:color`에 상태별 색상 값을 바인딩하고 기본 슬롯에는 사용자가 읽을 상태명을 출력합니다. 배경까지 채우려면 `type="bg-light"`를 사용합니다.

## API

## KrdsBadge

<ComponentApi name="KrdsBadge" />
