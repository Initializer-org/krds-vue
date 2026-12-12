# 건너뛰기 링크 Skip link

`KrdsSkipLink`를 페이지 맨 앞에 배치해 키보드 사용자가 반복되는 메뉴를 건너뛰고 본문으로 이동하도록 합니다.

## 기본

페이지 최상단에 배치합니다. 링크는 포커스를 받기 전까지 화면에서 숨겨져 있다가, 포커스를 받으면 화면 맨 위에 고정되어 표시되므로 예제를 별도 화면(iframe)에 띄웁니다. 미리보기 안으로 Tab 키를 눌러 포커스를 옮겨 확인하세요.

<DemoFrame src="/frame/skip-link/basic" title="건너뛰기 링크 기본 예제" :height="340" />

<<< ./demos/skip-link/Basic.vue

## 여러 링크

`links`로 여러 링크를 하나의 래퍼(`#krds-skip-link`) 안에 렌더링합니다. 컴포넌트를 여러 개 나란히 두면 `id`가 중복되므로 `links`를 사용합니다.

<DemoFrame src="/frame/skip-link/multiple-links" title="건너뛰기 링크 여러 링크 예제" :height="240" />

<<< ./demos/skip-link/MultipleLinks.vue

## 건너뛰기 링크를 눌러도 본문으로 가지 않으면 어떻게 하나요? {#usage-tip}

대상 ID가 실제 본문에 한 번만 있는지 확인하세요. 링크를 [헤더](/components/header) 앞에 두고 Tab과 Enter 키로 실행한 뒤 다음 초점이 본문에 오는지 점검합니다.

## Vue에서 본문과 주 메뉴로 각각 건너뛰려면? {#implementation}

`KrdsSkipLink`의 `:links`에 `href`와 `label`을 가진 항목 두 개를 전달합니다. 각각의 이동 대상 ID를 화면에 하나씩 둡니다.

## API

## KrdsSkipLink

<ComponentApi name="KrdsSkipLink" />
