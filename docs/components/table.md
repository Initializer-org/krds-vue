<script setup>
import Basic from './demos/table/Basic.vue'
import RowClick from './demos/table/RowClick.vue'
import StyleAndClass from './demos/table/StyleAndClass.vue'
import NoData from './demos/table/NoData.vue'
import NoDataSlot from './demos/table/NoDataSlot.vue'
import CellSlot from './demos/table/CellSlot.vue'
</script>

# 표 Table

`KrdsTable`에 `columns`와 `rows`를 전달하면 행 데이터를 표로 표시하고 첫 번째 셀을 행 제목으로 사용합니다.

## 기본 테이블

`columns`로 열을, `rows`로 행 데이터를 정의합니다. 각 행의 첫 번째 셀은 행 제목(`th scope="row"`)으로 렌더되고, `headerStyle`의 `width`는 `colgroup`의 열 너비로도 쓰입니다. KRDS 표 스타일은 `class`에 `data`가 있을 때 적용되므로 원본 KRDS 마크업처럼 `col data`를 지정합니다. `caption`은 화면에 보이지 않고 스크린 리더로 읽히므로 표의 구성을 설명하는 문장으로 씁니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/table/Basic.vue

## 행 클릭

`row-click` 리스너가 있을 때만 행이 포커스를 받고(`tabindex="0"`) 클릭이나 Enter·Space 키로 선택됩니다. 리스너가 없으면 행은 대화형으로 동작하지 않습니다.

<div class="demo vp-raw"><RowClick /></div>

<<< ./demos/table/RowClick.vue

## 스타일 & 클래스 기능

열마다 헤더 셀에는 `headerStyle`·`headerClasses`를, 바디 셀에는 `style`·`classes`를 지정합니다. 바디 셀의 `style`·`classes`는 행 데이터를 받는 함수로도 줄 수 있습니다. `align`을 지정하면 헤더와 바디 셀에 `text-<align>` 클래스가 붙습니다. 클래스의 스타일은 앱의 CSS에서 정의합니다.

<div class="demo vp-raw"><StyleAndClass /></div>

<<< ./demos/table/StyleAndClass.vue

## 셀 슬롯

배지·버튼·체크박스처럼 글자가 아닌 내용은 열 이름(`name`)으로 슬롯을 받아 그립니다. `#cell-<name>`은 본문 셀 내용을 바꾸고 `{ row, column, value, index }`를 받습니다(`value`는 `field`로 꺼낸 값). `#header-<name>`은 헤더 셀 내용을 바꿔 화면에 숨긴 열 제목 등에 씁니다. 셀 태그(첫 열은 `th scope="row"`)와 `style`·`classes`는 그대로 유지되고, 슬롯으로만 그리는 열은 `field`를 생략합니다. 버튼처럼 같은 이름이 행마다 반복되면 숨김 텍스트로 어느 행의 버튼인지 알려 줍니다.

<div class="demo vp-raw"><CellSlot /></div>

<<< ./demos/table/CellSlot.vue

## 빈 데이터 (기본)

`rows`가 비어 있으면 모든 열을 합친 셀에 "데이터가 없습니다."를 표시합니다.

<div class="demo vp-raw"><NoData /></div>

<<< ./demos/table/NoData.vue

## 빈 데이터 (커스텀 슬롯)

`no-data` 슬롯으로 빈 상태 내용을 바꿉니다.

<div class="demo vp-raw"><NoDataSlot /></div>

<<< ./demos/table/NoDataSlot.vue

## 조회 결과가 없을 때 빈 표만 보여 줘도 되나요? {#usage-tip}

조회가 끝나면 결과가 없다는 문구와 검색 조건 변경 방법을 표시합니다. 결과가 없을 때는 이동할 곳이 없는 [페이지네이션](/components/pagination)도 숨깁니다.

## Vue에서 상태 열에만 배지를 표시하려면? {#implementation}

`KrdsTable`의 해당 열 셀 슬롯에서 전달받은 `value`에 따라 `KrdsBadge`의 색과 문구를 정합니다. 원본 `rows`에는 상태 코드를 유지하세요.

[실습에서 확인하기 — 검색 결과를 표로 표시하기](/guide/data-lookup)

## API

## KrdsTable

<ComponentApi name="KrdsTable" />

### 열 이름 슬롯

열 이름(`name`)마다 받는 슬롯입니다. 이름이 열 정의에 따라 정해져 위 Slots 표에는 나오지 않습니다.

| 이름            | 인자                                                                    | 설명                                             |
| --------------- | ----------------------------------------------------------------------- | ------------------------------------------------ |
| `cell-<name>`   | `{ row: TableRow, column: TableColumn, value: unknown, index: number }` | 본문 셀 내용. 셀 태그와 `style`·`classes`는 유지 |
| `header-<name>` | `{ column: TableColumn }`                                               | 헤더 셀 내용 (예: 화면에 숨긴 열 제목)           |
