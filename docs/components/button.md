<script setup>
import Hierarchy from './demos/button/Hierarchy.vue'
import Sizes from './demos/button/Sizes.vue'
import WithIcon from './demos/button/WithIcon.vue'
import Text from './demos/button/Text.vue'
import IconOnly from './demos/button/IconOnly.vue'
</script>

# 버튼 Button

`KrdsButton`의 `variant`로 신청과 취소의 우선순위를 구분하고 `@click`으로 동작을 연결합니다.

## 계층

`variant`로 버튼의 중요도를 표현합니다. 화면의 주요 행동에는 `primary`를 한 번만 사용합니다.

<div class="demo vp-raw"><Hierarchy /></div>

<<< ./demos/button/Hierarchy.vue

## 사이즈

<div class="demo vp-raw"><Sizes /></div>

<<< ./demos/button/Sizes.vue

## 아이콘 버튼

텍스트 앞이나 뒤에 아이콘을 둘 수 있습니다. 아이콘 크기는 버튼 크기에 맞춰집니다.

<div class="demo vp-raw"><WithIcon /></div>

<<< ./demos/button/WithIcon.vue

## 텍스트 버튼

<div class="demo vp-raw"><Text /></div>

<<< ./demos/button/Text.vue

## 아이콘만 있는 버튼

보이는 텍스트가 없으므로 `sr-only` 텍스트로 버튼 이름을 반드시 제공합니다.

<div class="demo vp-raw"><IconOnly /></div>

<<< ./demos/button/IconOnly.vue

## 폼에서 취소를 눌렀는데 왜 제출되나요? {#usage-tip}

폼 안에서 제출 외의 동작에는 `type="button"`을 명시하고 제출용 버튼에는 `type="submit"`을 지정하세요. 다른 페이지로 이동할 때는 [링크](/components/link)를 사용합니다.

[민원 신청서에서 본인확인 수단 선택과 입력 검증 연결하기](/guide/application)

## Vue에서 저장 요청을 두 번 보내지 않으려면? {#implementation}

`:disabled="saving"`으로 버튼을 잠그고 `@submit.prevent` 처리 함수에서도 `saving`을 확인합니다. 요청이 끝나면 `finally`에서 잠금을 해제합니다.

[실습에서 확인하기 — 로그인 상태와 오류 처리](/guide/login)

## API

## KrdsButton

<ComponentApi name="KrdsButton" />
