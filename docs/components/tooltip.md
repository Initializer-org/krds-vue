<script setup>
import Basic from './demos/tooltip/Basic.vue'
import Vertical from './demos/tooltip/Vertical.vue'
import Box from './demos/tooltip/Box.vue'
</script>

# 툴팁 Tooltip

`KrdsTooltip`으로 용어에 짧은 설명을 붙이고 `type`으로 설명을 여는 버튼 모양을 선택합니다.

## 기본

`type`으로 트리거 버튼 모양(`default`, `icon`, `button`)을 정합니다. 툴팁은 버튼 옆에 표시되고 Esc 키나 창 스크롤로 닫힙니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/tooltip/Basic.vue

## 세로 배치 (vertical)

`vertical`을 지정하면 툴팁이 버튼 위나 아래에 표시됩니다.

<div class="demo vp-raw"><Vertical /></div>

<<< ./demos/tooltip/Vertical.vue

## 박스형 (box)

`box`를 지정하면 여러 줄 설명에 맞는 박스형 툴팁이 버튼 위나 아래에 표시됩니다.

<div class="demo vp-raw"><Box /></div>

<<< ./demos/tooltip/Box.vue

## 툴팁 안에 자세히 보기 링크를 넣어도 되나요? {#usage-tip}

툴팁에는 짧은 설명만 두세요. 링크나 버튼을 눌러야 한다면 사용자가 안쪽으로 초점을 옮길 수 있는 [상황별 도움말](/components/contextual-help)을 사용합니다.

## Vue에서 아이콘 버튼으로 설명을 열려면? {#implementation}

`KrdsTooltip`에 `type="icon"`과 `tooltip-content`를 지정합니다. 아이콘만 표시할 때는 슬롯에 `sr-only` 문구도 넣으세요.

## API

## KrdsTooltip

<ComponentApi name="KrdsTooltip" />
