<script setup>
import Basic from './demos/modal/Basic.vue'
import Sizes from './demos/modal/Sizes.vue'
import NoBackdrop from './demos/modal/NoBackdrop.vue'
import Full from './demos/modal/Full.vue'
import BottomSheet from './demos/modal/BottomSheet.vue'
import Persistent from './demos/modal/Persistent.vue'
</script>

# 모달 Modal

`KrdsModal`의 `v-model`로 확인 창을 여닫고 열린 동안 키보드 초점을 대화 상자 안에 유지합니다.

## 기본

`v-model`로 열림 상태를 제어합니다. 열리면 모달 안으로 포커스가 이동하고 Tab 키 포커스가 모달 안에서 순환하며, Esc 키나 배경 클릭으로 닫으면 연 버튼으로 포커스가 돌아갑니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/modal/Basic.vue

## 사이즈

<div class="demo vp-raw"><Sizes /></div>

<<< ./demos/modal/Sizes.vue

## 배경 없음

<div class="demo vp-raw"><NoBackdrop /></div>

<<< ./demos/modal/NoBackdrop.vue

## 풀팝업

<div class="demo vp-raw"><Full /></div>

<<< ./demos/modal/Full.vue

## 바텀시트

<div class="demo vp-raw"><BottomSheet /></div>

<<< ./demos/modal/BottomSheet.vue

## Persistent

중요한 결정을 받아야 할 때 배경 클릭과 Esc 키로 닫히지 않게 합니다.

<div class="demo vp-raw"><Persistent /></div>

<<< ./demos/modal/Persistent.vue

## 대화 상자를 닫은 뒤 초점은 어디로 가야 하나요? {#usage-tip}

기본적으로 창을 열었던 [버튼](/components/button)으로 돌아갑니다. 삭제 후 버튼까지 사라진다면 다음 항목이나 목록 제목으로 초점을 옮겨 사용자가 작업을 이어가게 하세요.

## Vue에서 저장 성공 후에만 닫으려면? {#implementation}

`KrdsModal`의 `v-model`에 연결한 값을 저장이 성공했을 때만 `false`로 바꿉니다. 실패하면 창을 유지하고 본문에 오류를 표시하세요.

## API

## KrdsModal

<ComponentApi name="KrdsModal" />
