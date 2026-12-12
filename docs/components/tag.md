<script setup>
import Basic from './demos/tag/Basic.vue'
import Sizes from './demos/tag/Sizes.vue'
import Link from './demos/tag/Link.vue'
import WithSlot from './demos/tag/WithSlot.vue'
</script>

# 태그 Tag

`KrdsTag`의 `remove` 이벤트에서 선택한 검색 조건을 제거하고 태그 목록을 갱신합니다.

## 기본

링크가 아닌 태그에는 삭제 버튼이 함께 표시되며, 누르면 `remove` 이벤트가 발생합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/tag/Basic.vue

## 사이즈

크기는 `KrdsTagGroup`의 `size`로 지정합니다.

<div class="demo vp-raw"><Sizes /></div>

<<< ./demos/tag/Sizes.vue

## 링크 태그

`link`를 지정하면 삭제 버튼 없이 `href`로 이동하는 링크로 렌더링됩니다.

<div class="demo vp-raw"><Link /></div>

<<< ./demos/tag/Link.vue

## 슬롯 사용

`remove` 이벤트에서 목록을 갱신해 태그를 삭제합니다.

<div class="demo vp-raw"><WithSlot /></div>

<<< ./demos/tag/WithSlot.vue

## 검색 조건 태그를 지워도 결과가 그대로라면 무엇을 확인하나요? {#usage-tip}

태그를 지울 때 실제 필터 값도 초기화하고 결과를 다시 조회하세요. [체크박스](/components/checkbox)와 태그가 같은 상태를 참조하면 두 표시가 어긋나지 않습니다.

## Vue에서 삭제한 태그가 다시 보이면 어떻게 하나요? {#implementation}

`@remove`에서 `ref`에 저장한 원본 배열을 `filter`로 갱신합니다. `v-for`에는 태그 ID를 키로 지정하세요.

## API

## KrdsTag

<ComponentApi name="KrdsTag" />

## KrdsTagGroup

<ComponentApi name="KrdsTagGroup" />
