<script setup>
import Basic from './demos/spinner/Basic.vue'
import WithLabel from './demos/spinner/WithLabel.vue'
import InputLoading from './demos/spinner/InputLoading.vue'
</script>

# 스피너 Spinner

`KrdsSpinner`는 부모 영역 중앙에 로딩 상태를 표시하고 `role="status"`로 처리 중임을 알립니다.

## 기본

스피너는 부모 요소의 너비와 높이를 채우고 가운데에 표시됩니다. `role="status"`와 화면 낭독기용 "로딩 중" 텍스트가 함께 렌더링됩니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/spinner/Basic.vue

## 라벨 포함

`label`로 스피너 옆에 안내 텍스트를 표시합니다.

<div class="demo vp-raw"><WithLabel /></div>

<<< ./demos/spinner/WithLabel.vue

## 입력 필드 로딩

입력 필드와 스피너를 `.form-spinner`로 감싸면 스피너가 입력 필드 오른쪽 안에 표시됩니다. `KrdsInput`의 `loading`을 지정해도 같은 구조로 렌더링됩니다.

<div class="demo vp-raw"><InputLoading /></div>

<<< ./demos/spinner/InputLoading.vue

## 조회 중과 결과 없음을 어떻게 구분하나요? {#usage-tip}

요청이 진행되는 동안만 스피너를 보여 줍니다. 응답이 비었다면 [표](/components/table) 영역에 ‘검색 결과가 없습니다’를, 요청이 실패했다면 재시도 방법을 표시하세요.

## Vue에서 조회 중인 영역에만 표시하려면? {#implementation}

대상 영역 안에 `<KrdsSpinner v-if="loading" label="조회 중" />`을 둡니다. 요청의 `finally`에서 `loading`을 해제하세요.

[실습에서 확인하기 — 데이터 조회와 재시도](/guide/data-lookup)

## API

## KrdsSpinner

<ComponentApi name="KrdsSpinner" />
