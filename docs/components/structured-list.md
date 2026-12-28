<script setup>
import Basic from './demos/structured-list/Basic.vue'
import SimpleBadge from './demos/structured-list/SimpleBadge.vue'
</script>

# 구조화 목록 Structured list

`KrdsStructuredList`의 `cardTop`, `cardBody`, `cardBtn` 슬롯을 사용해 민원별 설명과 작업을 카드로 구성합니다.

## 기본

`cardTop`, `cardBody`, `cardBtm`, `cardBtn` 슬롯으로 카드의 각 영역을 채웁니다. 내용을 넣은 슬롯의 영역만 렌더됩니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/structured-list/Basic.vue

## 뱃지만 있는 구조

<div class="demo vp-raw"><SimpleBadge /></div>

<<< ./demos/structured-list/SimpleBadge.vue

## 표형

같은 목록을 표로 보여 주는 형태입니다(원본 KRDS v1.1.0). 목록 위 도구 막대(`.search-list-top`)에 전체선택·일괄 작업 버튼과 목록 표시 개수·정렬 기준을 두고, 아래에 표와 페이지네이션을 둡니다. 정렬 기준은 PC에서 버튼, 모바일에서 셀렉트로 바뀝니다. 표는 `KrdsTable`의 [셀 슬롯](/components/table#셀-슬롯)으로 행마다 체크박스와 다운로드 버튼을 넣고, 도구 막대의 체크박스·버튼·셀렉트와 페이지네이션도 컴포넌트로 조합합니다. 전체선택은 지금 페이지의 행 기준입니다.

넓은 화면을 전제로 한 형태라 예제를 1200px 폭의 별도 화면(iframe)에 띄웁니다.

<DemoFrame src="/frame/structured-list/table" title="구조화 목록 표형 예제" :height="360" :width="1200" />

<<< ./demos/structured-list/TableType.vue

## 신청 내역은 카드와 표 중 어느 쪽이 좋나요? {#usage-tip}

각 신청의 상세 설명과 작업 버튼을 함께 보여 줄 때는 카드를 사용합니다. 날짜나 금액을 항목끼리 비교하는 것이 중요하다면 [표](/components/table)가 적합합니다.

## Vue에서 카드별 작업 버튼은 어디에 넣나요? {#implementation}

`KrdsStructuredList` 하나의 기본 슬롯에 `v-for`로 `li.structured-item`을 반복하고, `.card-btn` 안의 버튼에서 해당 항목의 ID를 클릭 함수에 전달합니다. 목록이 하나여야 화면낭독기가 전체 항목 수를 알려 주고 카드 사이 간격도 적용됩니다. `cardBody` 같은 카드 슬롯은 항목이 하나일 때 씁니다.

```vue
<KrdsStructuredList>
  <li v-for="item in items" :key="item.id" class="structured-item">
    <div class="in">
      <div class="card-body">
        <div class="c-text">
          <p class="c-tit">{{ item.name }}</p>
          <p class="c-txt">{{ item.description }}</p>
        </div>
      </div>
      <div class="card-btn">
        <KrdsButton size="small" @click="apply(item.id)">신청하기</KrdsButton>
      </div>
    </div>
  </li>
</KrdsStructuredList>
```

[실습에서 확인하기 — 검색 결과를 카드로 전환하기](/guide/data-lookup)

## API

## KrdsStructuredList

<ComponentApi name="KrdsStructuredList" />
