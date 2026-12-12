# 헤더 Header

`KrdsHeader`의 `utility`, `branding`, `navigation` 슬롯에 공통 기능과 기관명, 주 메뉴를 배치합니다.

## 기본

`utility`, `branding` 슬롯에는 KRDS 헤더 마크업을, `navigation` 슬롯에는 `KrdsMainMenu`를, `mobileNavigation` 슬롯에는 `KrdsMainMenu`(`variant="mobile"`)를 전달합니다.

헤더는 화면 상단에 고정(sticky)되고 메인 메뉴를 열면 화면 전체에 배경 딤이 깔리므로 예제를 별도 화면(iframe)에 띄웁니다. 예제는 1024px 폭 화면을 축소해 PC 레이아웃으로 보여 줍니다.

<DemoFrame src="/frame/header/basic" title="헤더 기본 예제" :height="480" :width="1024" />

<<< ./demos/header/Basic.vue

## 모바일

1024px 미만 화면에서는 유틸리티 메뉴와 PC 메인 메뉴가 숨겨지고 전체메뉴 버튼이 표시됩니다. 전체메뉴 버튼의 `aria-controls`를 모바일 드로어 id(`KrdsMainMenu`의 `mobileId`, 기본값 `mobile-nav`)에 연결하고 `v-model:open`으로 드로어를 엽니다. 아래는 같은 예제를 문서 폭(1024px 미만) 그대로 띄운 것으로, 전체메뉴 버튼으로 드로어를 확인할 수 있습니다.

<DemoFrame src="/frame/header/basic" title="헤더 모바일 예제" :height="640" />

## 모든 화면에서 긴 메뉴를 거쳐야 하나요? {#usage-tip}

공통 헤더 앞에 [건너뛰기 링크](/components/skip-link)를 두면 키보드로 바로 본문에 갈 수 있습니다. 이동 대상은 각 페이지에 하나만 둡니다.

## Vue에서 PC 메뉴를 어떤 슬롯에 넣나요? {#implementation}

`KrdsHeader`의 `#navigation`에 `KrdsMainMenu`를 배치합니다. 기관 로고는 `#branding`, 언어 설정 같은 보조 기능은 `#utility`로 구분합니다.

## API

## KrdsHeader

<ComponentApi name="KrdsHeader" />

## KrdsMainMenu

<ComponentApi name="KrdsMainMenu" />
