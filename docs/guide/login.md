---
title: 로그인 폼과 오류 처리
description: 'KRDS Vue 로그인 폼에서 @submit.prevent로 기본 제출을 막고 pending으로 중복 요청을 차단합니다. 오류 메시지를 표시하고 finally에서 입력을 다시 활성화합니다.'
---

<script setup>
import Login from '../components/demos/Login.vue'
</script>

# 로그인 폼과 오류 처리

## 로그인 버튼을 여러 번 눌러도 요청을 한 번만 보내려면? {#prevent-duplicate-submit}

`@submit.prevent`에서 요청 중인지 확인하고 `pending`이 참이면 반환합니다. 요청 중에는 입력과 버튼을 비활성화하고 `finally`에서 잠금을 해제합니다.

실제 계정이나 비밀번호를 입력하지 마세요. 이 예제는 테스트 아이디 `demo`만 사용해 로그인 화면의 상태 전환을 보여 줍니다. 인증 서버에 연결하지 않으며 세션도 만들지 않습니다.

1. 빈 칸으로 **로그인 실습**을 눌러 필수 입력 안내를 확인하세요.
2. `guest`를 입력해 오류를 확인하고, 이어서 `demo`를 입력하세요.
3. 버튼을 누르거나 Enter를 누르면 요청이 끝날 때까지 입력과 [인증 수단 선택](/components/radio)이 잠깁니다.
4. 완료 후 **간편인증**으로 바꾸면 이전 결과가 지워집니다. 다시 제출하면 새 인증 수단이 완료 문구에 표시됩니다.

<div class="demo vp-raw"><Login /></div>

## Vue 예제 코드

<<< ../components/demos/Login.vue

## 실제 서비스에서는 무엇을 바꿔야 하나요? {#production-login}

모의 응답 부분을 서비스의 인증 요청으로 교체하고 서버에서 확인한 결과에 따라 화면을 전환합니다. 실패하면 [입력 필드](/components/input)에 다시 입력할 기회를 주고 [제출 버튼](/components/button)을 활성화하세요. 인증 수단을 고르는 화면은 [민원 신청서 예제](/guide/application)에서 확인할 수 있습니다.
