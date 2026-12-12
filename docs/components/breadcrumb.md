<script setup>
import Basic from './demos/breadcrumb/Basic.vue'
</script>

# 브레드크럼 Breadcrumb

`KrdsBreadcrumb`의 `items`에 홈부터 현재 페이지까지 순서대로 넣고 `showHomeIcon`으로 홈 아이콘 표시를 정합니다.

## 기본

`items`의 첫 항목은 홈 아이콘과 함께 표시되고(`showHomeIcon`), 마지막 항목은 현재 페이지(`aria-current="page"`)로 표시됩니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/breadcrumb/Basic.vue

## 현재 페이지도 링크로 만들어야 하나요? {#usage-tip}

마지막에는 현재 페이지 이름을 두고 상위 경로만 이동할 수 있게 합니다. 같은 페이지의 소제목으로 이동하려면 [본문 내 탐색](/components/in-page-navigation)을 사용합니다.

## Vue에서 홈 아이콘만 숨길 수 있나요? {#implementation}

`:show-home-icon="false"`로 아이콘을 숨기고 `items`의 첫 항목에 ‘홈’ 문구와 이동 주소를 남깁니다.

## API

## KrdsBreadcrumb

<ComponentApi name="KrdsBreadcrumb" />
