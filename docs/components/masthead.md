<script setup>
import Basic from './demos/masthead/Basic.vue'
</script>

# 공식 배너 Masthead

`KrdsMasthead`의 기본 슬롯에 공식 안내 문구를 넣어 정부 서비스임을 페이지 상단에 표시합니다.

## 기본

페이지의 공통 레이아웃에서 헤더 위에 한 번만 배치합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/masthead/Basic.vue

## 공식 배너에 기관별 안내를 넣어도 되나요? {#usage-tip}

공식 배너는 정부 서비스임을 알리는 용도로 사용합니다. 실제 운영 주체는 [운영기관 식별자](/components/identifier)에 별도로 표시하고 예제 문구는 해당하는 서비스에만 적용하세요.

## Vue 레이아웃에서 배너가 반복되면 어떻게 하나요? {#implementation}

라우트별 컴포넌트에서 `KrdsMasthead`를 제거하고 `RouterView` 밖의 공통 레이아웃에서 한 번만 렌더링합니다.

## API

## KrdsMasthead

<ComponentApi name="KrdsMasthead" />
