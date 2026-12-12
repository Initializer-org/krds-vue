<script setup>
import Basic from './demos/step-indicator/Basic.vue'
import ForcedStatus from './demos/step-indicator/ForcedStatus.vue'
import WithPageTitle from './demos/step-indicator/WithPageTitle.vue'
</script>

# 단계 표시기 Step indicator

`KrdsStepIndicator`의 `modelValue`에 0부터 시작하는 인덱스를 주면 현재 `KrdsStep`과 완료된 단계를 구분할 수 있습니다.

## 기본

`modelValue`에 현재 단계의 인덱스(0부터 시작)를 지정합니다. 그보다 앞의 단계는 완료(`done`), 뒤의 단계는 대기(`pending`) 상태로 표시됩니다. 단계 표시기는 진행 상태만 보여 주므로(단계를 눌러 이동하지 않음), 이전/다음 버튼 등에서 `modelValue`를 바꿔 단계를 옮깁니다. API 표의 `update:modelValue` 이벤트는 기존 코드 호환용으로 남아 있으며 보내지 않습니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/step-indicator/Basic.vue

## 상태 지정

`KrdsStep`의 `status`로 단계의 상태를 직접 지정합니다. `status`는 `modelValue`로 계산한 상태보다 우선합니다.

<div class="demo vp-raw"><ForcedStatus /></div>

<<< ./demos/step-indicator/ForcedStatus.vue

## 페이지 타이틀과 함께

<div class="demo vp-raw"><WithPageTitle /></div>

<<< ./demos/step-indicator/WithPageTitle.vue

## 입력 오류가 있어도 다음 단계로 옮겨야 하나요? {#usage-tip}

현재 단계에서 오류를 고칠 수 있게 하고 검증에 성공한 뒤에만 진행 위치를 바꾸세요. 처리 중에는 [스피너](/components/spinner)로 대기 상태를 알려 줍니다.

## Vue에서 첫 단계와 두 번째 단계를 어떻게 구분하나요? {#implementation}

`:model-value`에 첫 단계는 `0`, 두 번째는 `1`을 전달합니다. 단계 이동은 이전·다음 버튼에서 값을 갱신합니다.

[실습에서 확인하기 — 다단계 신청서와 입력값 유지](/guide/multi-step)

## API

## KrdsStepIndicator

<ComponentApi name="KrdsStepIndicator" />

## KrdsStep

<ComponentApi name="KrdsStep" />
