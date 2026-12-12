<script setup>
import Basic from './demos/tabs/Basic.vue'
import Fill from './demos/tabs/Fill.vue'
import Full from './demos/tabs/Full.vue'
import Disabled from './demos/tabs/Disabled.vue'
import Controlled from './demos/tabs/Controlled.vue'
</script>

# 탭 Tab

`KrdsTabs`에 전달한 각 탭의 `id`와 같은 이름으로 슬롯을 만들면 선택에 따라 본문이 전환됩니다.

## 기본

`tabs`의 각 항목 `id`와 같은 이름의 슬롯에 패널 내용을 넣습니다. 처음에는 비활성화되지 않은 첫 번째 탭이 선택되고, 선택된 탭에는 스크린 리더용 "선택됨" 텍스트(`selectedText`)가 붙습니다. 좌우 방향키로 탭 버튼 사이에서 포커스를 옮길 수 있습니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/tabs/Basic.vue

## 버튼형

<div class="demo vp-raw"><Fill /></div>

<<< ./demos/tabs/Fill.vue

## 풀사이즈

<div class="demo vp-raw"><Full /></div>

<<< ./demos/tabs/Full.vue

## 비활성화

항목에 `disabled: true`를 주면 해당 탭을 선택할 수 없습니다.

<div class="demo vp-raw"><Disabled /></div>

<<< ./demos/tabs/Disabled.vue

## 외부 제어

`v-model`로 선택된 탭의 `id`를 제어합니다. 탭이 바뀌면 `change` 이벤트도 발생합니다.

<div class="demo vp-raw"><Controlled /></div>

<<< ./demos/tabs/Controlled.vue

## 탭을 선택했는데 내용이 비어 있는 이유는 무엇인가요? {#usage-tip}

선택한 탭에 대응하는 패널이 실제로 렌더링되는지, 식별자가 정확히 일치하는지 확인하세요. 여러 내용을 동시에 펼쳐 보려면 [아코디언](/components/accordion)을 사용합니다.

## Vue에서 동적으로 탭과 패널을 만들려면? {#implementation}

탭 배열을 `v-for`로 순회하며 `#[tab.id]`로 슬롯 이름을 지정합니다. `:key`도 같은 고유 ID를 사용하세요.

## API

## KrdsTabs

<ComponentApi name="KrdsTabs" />
