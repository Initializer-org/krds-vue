<script setup>
import Basic from './demos/critical-alerts/Basic.vue'
import Types from './demos/critical-alerts/Types.vue'
</script>

# 긴급 공지 Critical alerts

`KrdsCriticalAlerts`로 서비스 중단을 알리고 `link-href`와 `link-text`로 상세 일정에 연결합니다.

## 기본

`link-href`를 지정하면 링크가 표시됩니다. 링크 텍스트(`link-text`)는 768px 미만 화면에서 숨겨지고 화살표 아이콘만 남습니다. 화면낭독기는 화면 폭과 관계없이 링크 텍스트를 링크 이름으로 읽습니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/critical-alerts/Basic.vue

## 타입

`type`에 따라 배지 문구가 `danger`는 긴급, `ok`는 안전, `info`는 안내로 표시됩니다.

<div class="demo vp-raw"><Types /></div>

<<< ./demos/critical-alerts/Types.vue

## 점검 공지에는 어떤 내용을 먼저 쓰나요? {#usage-tip}

중단되는 서비스와 시간을 본문 첫머리에 적고 대체 접수 방법은 [링크](/components/link)로 연결합니다. 링크를 열지 않아도 영향 범위를 알 수 있어야 합니다.

## API

## KrdsCriticalAlerts

<ComponentApi name="KrdsCriticalAlerts" />
