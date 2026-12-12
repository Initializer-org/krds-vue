# 레이아웃 Layout

`KrdsLayout`은 페이지를 `#wrap`으로 감싸고 스크롤 방향에 따라 `scroll-up` 또는 `scroll-down` 클래스를 적용합니다.

## 기본

`#wrap` 요소를 만들고 창 스크롤 방향에 따라 `scroll-up`/`scroll-down` 클래스를 붙여 헤더를 숨기거나 다시 보여 줍니다. 창 스크롤에 의존하므로 예제를 별도 화면(iframe)에 띄웁니다. 스크롤 위치를 `#container` 요소 기준으로 판단하므로 본문은 `id="container"` 요소에 넣습니다. 예제는 1024px 폭 화면을 축소해 PC 레이아웃으로 보여 줍니다. 1024px 미만 화면에서는 헤더 유틸리티 메뉴, 주 메뉴, 사이드 메뉴가 숨겨지고 전체메뉴 버튼이 표시됩니다.

<DemoFrame src="/frame/layout/basic" title="레이아웃 기본 예제" :height="560" :width="1024" />

<<< ./demos/layout/Basic.vue

## 스크롤 감지 비활성화

`enableScrollDetection`을 `false`로 지정하면 스크롤 클래스를 붙이지 않습니다.

<DemoFrame src="/frame/layout/scroll-disabled" title="스크롤 감지를 끈 레이아웃 예제" :height="240" />

<<< ./demos/layout/ScrollDisabled.vue

## 상단 메뉴 아래에 본문이 가려지면 무엇을 확인하나요? {#usage-tip}

고정 [헤더](/components/header)의 높이와 본문 시작 위치를 함께 확인하세요. 본문 제목으로 이동할 때는 `scroll-margin-top`에 필요한 여백을 지정합니다.

## Vue에서 스크롤해도 헤더를 유지하려면? {#implementation}

`KrdsLayout`에 `:enable-scroll-detection="false"`를 지정해 스크롤 방향 감지를 끕니다. 헤더 위치를 직접 제어하는 화면에서 사용하세요.

## API

## KrdsLayout

<ComponentApi name="KrdsLayout" />
