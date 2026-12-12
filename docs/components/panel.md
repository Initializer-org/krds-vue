# 패널 Panel

`KrdsPanel`의 `v-model`에 열림 상태를 연결해 본문 오른쪽에 작성 도움말을 표시합니다.

## 기본

`v-model`로 펼침 상태를 제어합니다. 도움말 버튼과 패널이 화면 오른쪽에 고정(`position: fixed`)되므로 예제를 별도 화면(iframe)에 띄웁니다. 예제는 1024px 폭 화면을 축소해 보여 줍니다. 1024px 미만 화면에서는 패널이 화면 폭에서 3rem을 뺀 너비로 열리고 뒤 배경이 어두워집니다.

<DemoFrame src="/frame/panel/basic" title="패널 기본 예제" :height="480" :width="1024" />

<<< ./demos/panel/Basic.vue

## 도움 패널

기본 슬롯에 `KrdsTabs`를 넣어 도움 탭과 따라하기 탭을 구성합니다.

<DemoFrame src="/frame/panel/help" title="도움 패널 예제" :height="560" :width="1024" />

<<< ./demos/panel/Help.vue

## 따라하기 패널

`KrdsTabs`의 `v-model`을 `tutorial`로 지정해 따라하기 탭이 먼저 보이게 합니다.

<DemoFrame src="/frame/panel/tutorial" title="따라하기 패널 예제" :height="560" :width="1024" />

<<< ./demos/panel/Tutorial.vue

## 도움말을 보면서 계속 작성하려면 어떤 방식을 쓰나요? {#usage-tip}

단계를 따라가며 참고할 설명은 패널에 둡니다. 사용자가 확인 후에만 다음 작업으로 넘어가야 한다면 [모달](/components/modal)을 선택합니다.

## Vue에서 도움 패널을 다른 버튼으로 열려면? {#implementation}

`KrdsPanel`의 `v-model`을 `ref(false)`와 연결합니다. 도움을 요청하는 버튼의 `@click`에서 같은 값을 `true`로 변경하세요.

## API

## KrdsPanel

<ComponentApi name="KrdsPanel" />

## KrdsTabs

<ComponentApi name="KrdsTabs" />
