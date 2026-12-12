# 화면 크기 조정 Resize

`KrdsResize`는 크기 선택에 따라 문서 본문의 `zoom`을 조절해 화면 전체를 확대하거나 축소합니다.

## 기본

크기를 고르면 `document.body.style.zoom`을 0.9~1.5배로 바꿔 화면 전체를 확대·축소하므로 예제를 별도 화면(iframe)에 띄웁니다. 초기화 버튼은 보통(1배)으로 되돌립니다.

<DemoFrame src="/frame/resize/basic" title="화면 크기 조정 기본 예제" :height="480" />

<<< ./demos/resize/Basic.vue

## v-model

`v-model`로 고른 크기(`sm` 작게 · `md` 보통 · `lg` 조금 크게 · `xlg` 크게 · `xxlg` 가장 크게)를 주고받습니다. 처음 값을 주면 그 크기로 시작하고, 고른 값을 저장해 두었다가 다음 방문 때 다시 넘기면 사용자가 고른 크기를 유지할 수 있습니다.

<DemoFrame src="/frame/resize/v-model" title="화면 크기 조정 v-model 예제" :height="480" />

<<< ./demos/resize/VModel.vue

## 화면을 확대했을 때 무엇을 확인해야 하나요? {#usage-tip}

최대 크기에서 [헤더](/components/header)의 메뉴가 잘리거나 하단 버튼이 본문을 가리지 않는지 확인합니다. 키보드로 기본 크기 복원도 가능해야 합니다.

## Vue에서 현재 배율을 다른 화면과 공유하려면? {#implementation}

`KrdsResizeScale` 타입의 값을 `v-model`과 연결해 공통 상태에 보관합니다. 다시 진입했을 때 같은 값을 전달하세요.

## API

## KrdsResize

<ComponentApi name="KrdsResize" />
