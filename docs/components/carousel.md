<script setup>
import Basic from './demos/carousel/Basic.vue'
import Banner from './demos/carousel/Banner.vue'
import Autoplay from './demos/carousel/Autoplay.vue'
import NoLoop from './demos/carousel/NoLoop.vue'
import Fraction from './demos/carousel/Fraction.vue'
</script>

# 캐러셀 Carousel

`KrdsCarousel`에 `variant="visual"`을 지정하고 `v-for`로 슬라이드를 만들면 여러 서비스를 차례로 소개할 수 있습니다.

## 기본 (비주얼 배너형)

`aria-label`에 묶음의 주제를 적고 각 슬라이드의 `key`에는 항목을 구분하는 값을 지정합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/carousel/Basic.vue

## 배너형

배너형은 인디케이터 안에 분수형 페이지네이션과 이전/다음·더 보기 버튼을 배치합니다.

<div class="demo vp-raw"><Banner /></div>

<<< ./demos/carousel/Banner.vue

## 자동 재생

자동 재생 중에는 정지 버튼이 노출되며, 정지하면 재생 버튼으로 바뀝니다. 마우스 오버나 키보드 포커스가 캐러셀 안에 있는 동안에는 자동 재생이 멈춥니다.

<div class="demo vp-raw"><Autoplay /></div>

<<< ./demos/carousel/Autoplay.vue

## 순환 없음

`loop`를 끄면 처음과 마지막 슬라이드에서 이전/다음 버튼이 비활성화됩니다.

<div class="demo vp-raw"><NoLoop /></div>

<<< ./demos/carousel/NoLoop.vue

## 분수형 페이지네이션

페이지네이션 방식은 형태와 무관하게 `pagination` 속성으로 바꿀 수 있습니다.

<div class="demo vp-raw"><Fraction /></div>

<<< ./demos/carousel/Fraction.vue

## 꼭 읽어야 하는 공지도 슬라이드에 넣어도 되나요? {#usage-tip}

자동으로 넘어가면 내용을 놓칠 수 있습니다. 서비스 중단처럼 즉시 알아야 할 소식은 [긴급 공지](/components/critical-alerts)로 화면에 계속 표시하세요.

## Vue에서 배너 순서를 바꿀 때 슬라이드를 어떻게 식별하나요? {#implementation}

`v-for`의 `:key`에 배너 ID를 사용합니다. 배열 순번 대신 항목별 고유 키를 두면 재정렬해도 같은 항목을 구분할 수 있습니다.

## API

## KrdsCarousel

<ComponentApi name="KrdsCarousel" />
