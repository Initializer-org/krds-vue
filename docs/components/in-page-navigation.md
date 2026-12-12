# 콘텐츠 내 탐색 In-page navigation

`KrdsInPageNavigation`의 `items`에 본문 섹션을 등록하면 스크롤 위치에 따라 현재 읽는 구간을 표시합니다.

## 기본

화면에 고정되고 창 스크롤에 맞춰 현재 섹션을 표시하므로 예제를 별도 화면(iframe)에 띄웁니다. 768px 이상 화면에서는 본문 오른쪽에 고정되고 그보다 좁으면 본문 위에 표시됩니다. 이 예제는 800px 폭 화면을 축소해 보여 줍니다. KRDS 레이아웃(`#container.krds-in-page-navigation-type > .inner.in-between > .contents`) 안에 배치해야 합니다.

<DemoFrame src="/frame/in-page-navigation/basic" title="콘텐츠 내 탐색 기본 예제" :height="620" :width="800" />

<<< ./demos/in-page-navigation/Basic.vue

## 목차를 눌러도 해당 섹션으로 이동하지 않는 이유는 무엇인가요? {#usage-tip}

목차의 `#process`와 본문 제목의 `id="process"`처럼 철자와 대소문자를 맞추고 중복 ID를 제거하세요. 페이지 간 이동에는 [사이드 메뉴](/components/side-navigation)를 사용합니다.

## Vue에서 목차 아래에 신청 버튼을 넣으려면? {#implementation}

`KrdsInPageNavigation`의 `#action` 슬롯에 `KrdsButton`을 배치합니다. `items`에는 본문으로 이동할 섹션만 남겨 두세요.

## API

## KrdsInPageNavigation

<ComponentApi name="KrdsInPageNavigation" />
