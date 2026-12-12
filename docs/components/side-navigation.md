<script setup>
import Basic from './demos/side-navigation/Basic.vue'
import TwoDepthLink from './demos/side-navigation/TwoDepthLink.vue'
import Multiple from './demos/side-navigation/Multiple.vue'
</script>

# 사이드 메뉴 Side navigation

`KrdsSideNavigation`에 `v-model`로 메뉴 배열을 연결하고 `subItems`로 하위 탐색 항목을 구성합니다.

## 기본

`v-model`로 메뉴 배열을 전달하고 `expanded`로 처음에 열어 둘 항목을 지정합니다. 예제에서 2단계 ‘민원 신청’을 펼치면 하위 목록이 나타납니다. 그 안의 3단계 ‘온라인 민원’을 누르면 `subItems`에 담긴 로그인, 신청서, 조회 링크가 팝업으로 열립니다.

4단계 팝업을 열면 팝업 제목으로 초점이 옮겨 가고, 제목을 눌러 닫으면 팝업을 연 버튼으로 초점이 돌아옵니다. Tab으로 팝업을 벗어나거나 팝업 밖을 누르면 팝업이 닫히고, 초점은 옮겨 간 곳에 그대로 둡니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/side-navigation/Basic.vue

## 하위 메뉴가 없는 링크 {#_2depth-링크}

`subItems`가 없는 2단계 항목은 링크로 렌더링되고, `onClick`으로 클릭 동작을 지정할 수 있습니다.

<div class="demo vp-raw"><TwoDepthLink /></div>

<<< ./demos/side-navigation/TwoDepthLink.vue

## 여러 개 배치

한 페이지에 여러 개를 두어도 내부 id는 겹치지 않습니다. `aria-label`로 각 메뉴를 구분합니다.

<div class="demo vp-raw"><Multiple /></div>

<<< ./demos/side-navigation/Multiple.vue

## 현재 메뉴와 상위 메뉴를 어떻게 구분하나요? {#usage-tip}

현재 경로에 해당하는 항목만 선택 상태로 표시하고 상위 그룹은 펼쳐 둡니다. 사이트 전체에서의 위치는 [브레드크럼](/components/breadcrumb)으로 보여 주세요.

## Vue에서 하위 메뉴를 처음부터 열려면? {#implementation}

`v-model` 배열에서 `subItems`를 가진 상위 항목에 `expanded: true`를 지정합니다. 현재 경로의 상위 항목만 펼치면 긴 메뉴를 줄일 수 있습니다.

## API

## KrdsSideNavigation

<ComponentApi name="KrdsSideNavigation" />
