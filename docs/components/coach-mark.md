<script setup>
import Basic from './demos/coach-mark/Basic.vue'
</script>

# 코치마크 Coach mark

여러 `KrdsCoachMark`가 하나의 `v-model`을 공유하면 현재 단계와 일치하는 입력 영역에만 안내를 띄울 수 있습니다.

## 기본

단계마다 `KrdsCoachMark`를 두고 같은 `v-model`을 연결합니다. `v-model` 값이 `active-step`과 같은 코치마크에만 말풍선이 표시되며, 다음으로·이전으로 버튼이 `v-model`을 바꾸고 그만보기 버튼은 `close` 이벤트를 보냅니다. 말풍선은 대상 요소 위쪽에 표시되므로 위에 여백을 둡니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/coach-mark/Basic.vue

## 안내가 끝난 뒤 같은 설명을 다시 보려면 어떻게 하나요? {#usage-tip}

‘사용법 다시 보기’ 버튼에서 첫 단계로 돌아가도록 연결하세요. 입력 중 자주 확인하는 조건은 해당 필드 옆 [도움말](/components/contextual-help)에도 제공합니다.

## Vue에서 안내를 처음부터 다시 시작하려면? {#implementation}

여러 `KrdsCoachMark`에 연결한 공통 `v-model`을 첫 항목의 `active-step` 값으로 되돌립니다. 종료 시에는 어떤 단계와도 일치하지 않는 `null`로 바꿉니다.

## API

## KrdsCoachMark

<ComponentApi name="KrdsCoachMark" />
