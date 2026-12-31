<script setup>
import Basic from './demos/accordion/Basic.vue'
import Line from './demos/accordion/Line.vue'
</script>

# 아코디언 Accordion

`KrdsAccordionGroup`에서 열린 항목의 ID를 관리하면 여러 `KrdsAccordionItem` 중 신청 자격만 먼저 펼칠 수 있습니다.

## 기본

`KrdsAccordionGroup` 안에 `KrdsAccordionItem`을 둡니다. 열린 항목의 `id`를 `open-item`으로 내려 주고 `toggle` 이벤트로 받은 `id`로 갱신합니다. 예제처럼 같은 `id`를 다시 받으면 닫도록 하면 한 번에 한 항목만 열립니다.

`id`는 항목 요소의 id와 `accordion-header-{id}`, `accordion-collapse-{id}`에 그대로 쓰이므로 페이지 안에서 고유해야 합니다.

항목 제목은 기본 `h5`입니다. 페이지의 제목 구조에 맞춰 `heading-level`(2~6)로 바로 위 제목보다 한 단계 아래 수준을 지정합니다. 이 문서의 예제는 `h2` 아래에 있어 `3`을 씁니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/accordion/Basic.vue

## 라인

`type-line`을 지정하면 라인형으로 표시됩니다. 제목과 본문은 `title`, `content` 속성 대신 같은 이름의 슬롯으로도 넣을 수 있습니다.

<div class="demo vp-raw"><Line /></div>

<<< ./demos/accordion/Line.vue

## 자주 묻는 질문을 처음부터 펼쳐 둬도 되나요? {#usage-tip}

신청 자격처럼 먼저 읽을 항목만 열어 두고 나머지는 제목만 보여 주세요. 보충 설명 하나만 접을 때는 [디스클로저](/components/disclosure)가 간단합니다. 영상 원고는 [미디어의 원고 보기](/components/media#captions-check)로 제공할 수 있습니다.

## Vue에서 같은 항목을 다시 눌러 닫으려면? {#implementation}

`@toggle`로 받은 ID가 현재 `open-item`과 같으면 열린 값을 비우고, 다르면 새 ID를 저장합니다.

## API

## KrdsAccordionGroup

<ComponentApi name="KrdsAccordionGroup" />

## KrdsAccordionItem

<ComponentApi name="KrdsAccordionItem" />
