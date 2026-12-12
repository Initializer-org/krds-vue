<script setup>
import Basic from './demos/textarea/Basic.vue'
</script>

# 텍스트 영역 Textarea

`KrdsTextarea`의 `maxlength`로 여러 줄 입력의 길이를 제한하고 `showCount`로 글자 수 표시를 조절합니다.

## 기본

입력한 글자 수가 오른쪽 아래에 표시됩니다(`showCount`, 기본값 `true`). `maxlength`를 지정하면 최대 글자 수도 함께 표시됩니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/textarea/Basic.vue

## 글자 수 제한을 넘겼을 때 입력한 내용을 지워야 하나요? {#usage-tip}

작성한 내용은 유지하고 허용 길이와 초과한 글자 수를 알려 주세요. 이름처럼 한 줄이면 충분한 항목은 [입력 필드](/components/input)를 사용합니다.

## Vue에서 글자 수를 숨기면서 길이를 제한하려면? {#implementation}

`KrdsTextarea`에 `:show-count="false"`와 `:maxlength="500"`을 함께 지정합니다. 최대 길이는 입력 전에도 읽을 수 있게 안내하세요.

## API

## KrdsTextarea

<ComponentApi name="KrdsTextarea" />
