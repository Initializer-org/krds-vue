<script setup>
import Basic from './demos/disclosure/Basic.vue'
</script>

# 디스클로저 Disclosure

`KrdsDisclosure`의 `v-model`로 보충 설명을 펼치거나 접고 숨겨진 내용은 키보드 탐색에서 제외합니다.

## 기본

`v-model`로 펼침 상태를 제어합니다. 접혀 있는 동안 콘텐츠 영역은 `inert`로 포커스와 보조기기 대상에서 제외됩니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/disclosure/Basic.vue

## 접힌 영역 안에 필수 정보를 넣어도 되나요? {#usage-tip}

접수 기한과 필수 서류는 항상 표시하고 예외 사례만 접어 두세요. 여러 질문을 한 목록으로 묶으려면 [아코디언](/components/accordion)을 사용합니다.

## Vue에서 오류가 있는 추가 항목을 자동으로 펼치려면? {#implementation}

추가 필드 검증이 실패하면 `v-model` 값을 `true`로 바꿉니다. `await nextTick()` 뒤에 첫 오류 필드로 초점을 옮기세요.

## API

## KrdsDisclosure

<ComponentApi name="KrdsDisclosure" />
