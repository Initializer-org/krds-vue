<script setup>
import Basic from './demos/radio/Basic.vue'
</script>

# 라디오 버튼 Radio button

여러 `KrdsRadio`에 같은 `name`과 `v-model`을 연결하면 본인확인 수단 하나만 선택할 수 있습니다.

## 기본

같은 그룹의 라디오는 같은 `name`과 `v-model`을 쓰고, `modelValue`가 `value`와 같은 라디오가 선택됩니다. `description` 슬롯으로 부가 설명을 넣을 수 있고, `KrdsCheckArea`의 `column`으로 세로로 배치합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/radio/Basic.vue

## 인증 수단을 바꿔도 이전 선택이 남는 이유는 무엇인가요? {#usage-tip}

하나의 그룹에 같은 이름을 주고 각 항목에는 다른 값을 지정하세요. 여러 수단을 동시에 선택하도록 허용한다면 [체크박스](/components/checkbox)를 사용합니다.

[민원 신청서에서 본인확인 수단 선택과 입력 검증 연결하기](/guide/application)

## Vue에서 서버가 보낸 코드로 항목을 미리 선택하려면? {#implementation}

각 `KrdsRadio`의 `value`와 같은 타입으로 `v-model`을 초기화합니다. 문자열 코드와 숫자가 섞이면 일치하지 않으므로 데이터를 받을 때 형식을 맞추세요.

[실습에서 확인하기 — 인증 수단 변경과 확인 결과 초기화](/guide/login)

## API

## KrdsRadio

<ComponentApi name="KrdsRadio" />

## KrdsCheckArea

<ComponentApi name="KrdsCheckArea" />
