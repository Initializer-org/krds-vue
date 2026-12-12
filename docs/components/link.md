<script setup>
import Basic from './demos/link/Basic.vue'
import Variations from './demos/link/Variations.vue'
</script>

# 링크 Link

`KrdsLink`로 외부 페이지를 새 창에 열면 `target="_blank"`에 맞춰 `rel="noopener noreferrer"`가 자동으로 붙습니다.

## 기본

`target="_blank"`이면 `rel="noopener noreferrer"`가 자동으로 붙습니다. 새 창으로 열리는 링크는 `title`로 그 사실을 알립니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/link/Basic.vue

## 모든 링크 변형

<div class="demo vp-raw"><Variations /></div>

<<< ./demos/link/Variations.vue

## 다운로드와 화면 전환에도 버튼을 써야 하나요? {#usage-tip}

파일이나 페이지의 주소가 있다면 링크를 사용하고 목적지를 문구에 포함합니다. 저장 요청이나 대화 상자 열기처럼 현재 화면에서 실행할 동작에는 [버튼](/components/button)을 사용합니다.

## Vue에서 외부 링크임을 어떻게 안내하나요? {#implementation}

`KrdsLink`에 `target="_blank"`와 `title="새 창 열림"`을 주고 링크 문구에 목적지를 적습니다. 새 창의 `rel` 속성은 자동으로 추가됩니다.

## API

## KrdsLink

<ComponentApi name="KrdsLink" />
