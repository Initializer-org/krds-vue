<script setup>
import Basic from './demos/text-list/Basic.vue'
import Ordered from './demos/text-list/Ordered.vue'
</script>

# 텍스트 목록 Text list

`KrdsTextList`의 `type`으로 순서 유무를 정하고 `variant`로 항목의 글머리 모양을 선택합니다.

## 기본 (대시)

`type`으로 `ul`·`ol` 요소를, `variant`로 글머리 스타일을 정합니다. 항목(`li`) 안에 `KrdsTextList`를 넣어 3단계까지 중첩합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/text-list/Basic.vue

## 순서 있는 목록

`variant="ordered"`는 번호를 자동으로 붙이지 않으므로 항목마다 `<span class="num">`으로 번호를 직접 씁니다.

<div class="demo vp-raw"><Ordered /></div>

<<< ./demos/text-list/Ordered.vue

## 준비물과 신청 절차는 같은 목록으로 쓰나요? {#usage-tip}

순서가 없는 준비물은 글머리표로, 순서대로 따라야 하는 절차는 번호로 표시합니다. 사용자가 지금 어느 절차에 있는지도 보여 줘야 하면 [단계 표시기](/components/step-indicator)를 사용하세요.

## Vue에서 절차를 순서 목록으로 만들려면? {#implementation}

`KrdsTextList`의 `type="ol"`로 문서 구조를 지정하고 `variant`에서 번호 스타일을 고릅니다. 각 절차는 `li`로 작성하세요.

## API

## KrdsTextList

<ComponentApi name="KrdsTextList" />
