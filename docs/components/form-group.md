<script setup>
import Basic from './demos/form-group/Basic.vue'
import HintTypes from './demos/form-group/HintTypes.vue'
</script>

# 폼 그룹 Form group

`KrdsFormGroup` 안에 `KrdsFormLabel`과 `KrdsFormHint`를 함께 배치해 입력란의 이름과 작성 방법을 제공합니다.

## 기본

`KrdsFormLabel`의 `for`에 입력 컴포넌트의 `id`를 지정해 레이블을 연결합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/form-group/Basic.vue

## 도움말 유형

`KrdsFormHint`의 `type`을 `error`·`success`·`information`으로 지정하면 각각 에러·성공·정보 메시지 스타일로 표시됩니다(기본값 `hint`). 입력 컴포넌트의 상태(`state`)와 같은 값으로 맞춥니다.

<div class="demo vp-raw"><HintTypes /></div>

<<< ./demos/form-group/HintTypes.vue

## 입력 오류가 나면 어떤 문구를 보여 주나요? {#usage-tip}

‘잘못된 값’보다 ‘연락처는 숫자 11자리로 입력하세요’처럼 고칠 방법을 적습니다. 오류 문구의 `id`를 [입력 필드](/components/input)의 `aria-describedby`에 넣고 `aria-invalid="true"`를 함께 지정하면 화면낭독기가 입력칸에서 오류를 읽습니다. `aria-label`이나 `inputmode` 같은 추가 속성도 바깥 틀이 아니라 실제 입력칸에 붙습니다.

## Vue에서 반복 입력란의 레이블이 첫 칸만 가리키는 이유는 무엇인가요? {#implementation}

`v-for`의 각 항목에 고유한 `id`를 생성합니다. 같은 항목 안의 `KrdsFormLabel`에는 그 값을 `:for`로, `KrdsInput`에는 `:id`로 전달합니다.

## API

## KrdsFormGroup

<ComponentApi name="KrdsFormGroup" />

## KrdsFormLabel

<ComponentApi name="KrdsFormLabel" />

## KrdsFormHint

<ComponentApi name="KrdsFormHint" />
