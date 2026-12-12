<script setup>
import Basic from './demos/pagination/Basic.vue'
import WatchPage from './demos/pagination/WatchPage.vue'
</script>

# 페이지네이션 Pagination

`KrdsPagination`의 `v-model`에 현재 페이지를 연결하고 `max`로 마지막 페이지 번호를 지정합니다.

## 기본

`v-model`로 현재 페이지를, `max`로 전체 페이지 수를 지정합니다. `aria-label`(기본 '페이지 내비게이션')로 이름 붙인 내비게이션 영역(`nav`)이라, 한 페이지에 내비게이션이 여럿이어도 화면낭독기가 구분합니다. 페이지가 `pageRange`보다 많으면 첫 페이지와 마지막 페이지 사이를 생략 표시로 줄입니다. 첫 페이지의 이전, 마지막 페이지의 다음은 초점을 받지 않는 비활성 링크(`aria-disabled="true"`)로 남아 화면낭독기가 "이전, 링크, 사용 불가"로 읽습니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/pagination/Basic.vue

## 검색 조건을 바꾸면 현재 페이지는 어떻게 하나요? {#usage-tip}

첫 페이지로 이동하고 새 결과 수로 전체 페이지 수를 다시 계산하세요. [표](/components/table)와 페이지 번호를 같은 조회 결과로 갱신하면 빈 페이지에 남는 일을 막을 수 있습니다.

## Vue에서 페이지 번호로 조회를 다시 실행하려면? {#implementation}

`v-model`에 연결한 페이지 번호를 `watch`로 관찰합니다. 첫 조회도 여기서 실행한다면 `immediate: true`를 사용하고 마운트 시 중복 호출을 피하세요.

[실습에서 확인하기 — 페이지 이동과 재조회 시 초기화](/guide/data-lookup)

### 페이지 변경과 재조회

페이지를 바꾸면 `watch`가 모의 조회를 실행합니다. 빠르게 다른 페이지를 선택해도 마지막 요청의 결과만 표시합니다.

<div class="demo vp-raw"><WatchPage /></div>

<<< ./demos/pagination/WatchPage.vue

## API

## KrdsPagination

<ComponentApi name="KrdsPagination" />
