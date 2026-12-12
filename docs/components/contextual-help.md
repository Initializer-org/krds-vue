<script setup>
import Basic from './demos/contextual-help/Basic.vue'
import Positions from './demos/contextual-help/Positions.vue'
import HelpIcon from './demos/contextual-help/HelpIcon.vue'
</script>

# 맥락적 도움말 Contextual help

`KrdsContextualHelp`는 입력 항목 옆에 설명을 열고 도움말 속 링크나 버튼으로 초점을 옮겨 줍니다.

## 기본

아이콘 버튼을 누르면 도움말이 열리고 그 안의 첫 번째 링크나 버튼으로 포커스가 이동합니다. 닫기 버튼, Esc 키, 바깥 클릭으로 닫고, 닫기 버튼과 Esc 키로 닫으면 포커스가 아이콘 버튼으로 돌아옵니다. 도움말은 제목으로 이름 붙인 대화 상자(`role="dialog"`)라 화면낭독기가 제목과 함께 읽습니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/contextual-help/Basic.vue

## 위치

`position`으로 도움말이 열리는 위치를 지정합니다. 기본값은 `top left`입니다.

<div class="demo vp-raw"><Positions /></div>

<<< ./demos/contextual-help/Positions.vue

## 도움말 아이콘

`help-icon`을 지정하면 정보 아이콘 대신 도움(물음표) 아이콘을 표시합니다.

<div class="demo vp-raw"><HelpIcon /></div>

<<< ./demos/contextual-help/HelpIcon.vue

## 입력 조건은 도움말 안에만 넣어도 되나요? {#usage-tip}

필수 형식과 제한은 [입력 필드](/components/input) 근처에 항상 보여 주세요. 용어의 뜻이나 제출 기관을 찾는 방법처럼 필요한 사람만 읽을 내용은 도움말에 넣습니다.

## Vue에서 필드마다 다른 도움말 제목을 주려면? {#implementation}

`KrdsContextualHelp`의 `:tooltip-title`에 필드 이름을 전달합니다. 상세 설명과 참고 링크는 해당 인스턴스의 내용으로 넣습니다.

## API

## KrdsContextualHelp

<ComponentApi name="KrdsContextualHelp" />
