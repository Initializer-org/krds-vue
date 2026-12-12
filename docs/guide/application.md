---
title: 민원 신청서 만들기
description: 'KRDS Vue에서 신청인 이름을 검증하고 휴대폰 인증과 간편인증 중 하나를 선택하는 민원 신청서 예제입니다. 동작하는 예제와 전체 코드를 제공합니다.'
---

<script setup>
import Application from '../components/demos/Application.vue'
</script>

# 민원 신청서와 본인확인 수단 선택

## 신청서 입력을 어떻게 검증하나요? {#validate-form}

신청인 이름은 `trim()`으로 앞뒤 공백을 제거한 뒤 빈 값인지 확인하고, 본인확인 수단을 선택했는지 검사합니다. `KrdsInput`과 `KrdsRadio`에 각각 `v-model`로 상태를 연결합니다. 두 라디오에 같은 `name`과 같은 `ref`를 사용하고 `@submit.prevent`에서 값을 검사합니다.

[설치와 스타일 설정](/guide/getting-started)을 마친 뒤 아래 예제를 실행하세요. 이 예제는 입력 내용을 현재 화면에서만 확인합니다. 실제 인증과 민원 접수는 진행하지 않으므로 테스트 이름을 사용하세요.

1. 빈 상태에서 **입력 내용 확인**을 누르면 [신청인 이름](/components/input)을 요청합니다. 공백만 입력해도 같은 안내가 나옵니다.
2. 이름만 입력하고 다시 누르면 [본인확인 수단](/components/radio)을 선택하라는 안내가 나옵니다.
3. 휴대폰 인증이나 간편인증을 선택하고 [확인 버튼](/components/button)을 누르면 이름과 선택한 수단이 표시됩니다. 입력을 바꾸면 이전 결과가 사라집니다.

<div class="demo vp-raw"><Application /></div>

## Vue 예제 코드

<<< ../components/demos/Application.vue

## 수단을 고르면 본인확인이 끝나나요? {#identity-verification}

수단 선택은 어떤 인증 절차를 시작할지 정하는 단계입니다. 실제 서비스에서는 선택한 수단의 인증 절차를 연결하고 서버에서 성공을 확인한 뒤 [다음 단계](/components/step-indicator)로 이동하세요. 사용자가 인증을 취소하면 작성한 내용을 유지하고 수단을 다시 선택할 수 있게 합니다.
