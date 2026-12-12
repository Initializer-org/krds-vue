# 푸터 Footer

`KrdsFooter`의 `logo`, `content`, `bottom` 슬롯에 기관 로고와 연락처, 정책 링크를 나누어 배치합니다.

## 기본

`top`, `logo`, `content`, `bottom` 슬롯에 KRDS 푸터 마크업을 그대로 전달합니다. 하단에는 운영기관 식별자(`KrdsIdentifier`)를 함께 둡니다.

푸터 레이아웃은 화면 폭 기준으로 바뀌므로 예제를 별도 화면(iframe)에 띄웁니다. 예제는 1024px 폭 화면을 축소해 PC 레이아웃으로 보여 줍니다. 768px 미만 화면에서는 모바일 레이아웃으로 바뀝니다.

<DemoFrame src="/frame/footer/basic" title="푸터 기본 예제" :height="420" :width="1024" />

<<< ./demos/footer/Basic.vue

## 운영 기관과 문의처는 어디에 표시하나요? {#usage-tip}

하단에 기관명, 주소, 실제 연락 가능한 전화번호를 함께 적습니다. 사이트 운영 주체를 짧게 강조하려면 [운영기관 식별자](/components/identifier)를 함께 사용하세요.

## Vue에서 페이지마다 다른 연락처를 넣으려면? {#implementation}

공통 `KrdsFooter`의 `#content`에 담당 부서와 연락처를 바인딩합니다. 로고와 하단 정책 링크는 `#logo`와 `#bottom`에 유지합니다.

## API

## KrdsFooter

<ComponentApi name="KrdsFooter" />

## KrdsIdentifier

<ComponentApi name="KrdsIdentifier" />
