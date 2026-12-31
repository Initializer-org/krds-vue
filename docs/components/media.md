---
title: 동영상 자막과 원고 제공하기 KrdsMedia
description: 'Vue에서 KrdsMedia의 captions로 WebVTT 한국어 자막을 연결하고 transcript 슬롯으로 원고를 제공하세요. 동영상, 오디오, 외부 재생기 예제를 비교할 수 있습니다.'
---

<script setup>
import Video from './demos/media/Video.vue'
import Audio from './demos/media/Audio.vue'
</script>

# 접근 가능한 미디어 Accessible multimedia

`KrdsMedia`로 동영상을 제공할 때 `captions`에는 WebVTT 자막 주소를, `#transcript`에는 장면과 소리를 설명하는 원고를 넣습니다. `title`은 재생 영역의 이름입니다.

## 동영상

`src`·`title`(필수)을 주면 브라우저 기본 재생기(`<video controls>`)로 재생합니다. `captions`에 WebVTT 자막 주소를 주면 한국어 자막이 기본으로 켜지고, `#transcript` 슬롯에 원고를 넣으면 재생기 아래 **원고 보기**로 펼칠 수 있습니다. `poster`·`width` 등 나머지 속성은 `<video>`에 그대로 전달되고, 다른 언어 자막은 기본 슬롯에 `<track>`으로 넣습니다.

<div class="demo vp-raw"><Video /></div>

<<< ./demos/media/Video.vue

## 자막 파일을 연결했는데 글자가 보이지 않으면? {#captions-check}

`captions`에 지정한 주소를 직접 열어 첫 줄이 `WEBVTT`인지 확인하세요. 예제의 첫 자막은 0.5초부터 2.5초까지 표시됩니다.

1. 예제를 재생하고 1초 지점에서 일시 정지하세요. 자막을 켜면 ‘[알림음]’이 보입니다.
2. 브라우저의 네트워크 탭에서 `/demo/steps.ko.vtt` 응답이 HTML 오류 페이지인지 확인하세요. 프로젝트에 복사할 때는 영상과 자막을 함께 배포하고 실제 파일 경로로 바꿉니다.
3. **원고 보기**를 펼치면 알림음과 함께 어느 칸이 파란색으로 바뀌었는지 읽을 수 있습니다. 이 [펼침 영역](/components/disclosure)은 자막 설정과 독립적으로 동작합니다.

## 오디오

`audio`를 주면 `<audio controls>`로 재생합니다. 오디오는 자막이 화면에 보이지 않으므로 원고를 제공합니다.

<div class="demo vp-raw"><Audio /></div>

<<< ./demos/media/Audio.vue

## 외부 재생기

유튜브처럼 외부 재생기를 쓸 때는 `src` 없이 기본 슬롯에 `<iframe>`을 넣습니다. 제목과 원고 영역이 붙고, `<iframe>`은 폭에 맞춰 16:9로 표시됩니다. 자막은 외부 재생기에서 관리하고, `<iframe>`에는 `title`을 꼭 답니다.

```vue
<KrdsMedia title="민원 신청 안내 영상">
  <iframe src="https://www.youtube-nocookie.com/embed/영상ID" title="민원 신청 안내 영상" allowfullscreen></iframe>
  <template #transcript>
    <p>민원 신청은 세 단계로 진행됩니다. …</p>
  </template>
</KrdsMedia>
```

## 사용 지침

- 미디어를 만들 때 대체 정보(자막·원고·화면 해설·수어)를 함께 계획합니다. 녹화용 대본을 활용하면 원고를 만들기 쉽습니다.
- 여러 대체 정보를 제공하기 어렵다면 가장 많은 사용자가 쓸 수 있는 원고(설명적 원고)를 제공합니다.
- 대체 정보에는 미디어의 모든 정보를 담습니다. 화면에 보이는 배열·움직임과, 화면에 없는 박수 소리 같은 효과음도 적습니다.
- 자막은 오디오와 시간을 맞추고(WebVTT), 영상 속 중요한 시각 요소와 겹치지 않게 합니다.
- 영상 속 정보를 전하는 글자·도형은 배경과 4.5:1 이상의 명도 대비를 갖게 합니다.
- 화면 해설 버전이나 수어 영상이 있으면 원고 안에 링크로 안내합니다.
- 미디어를 바꾸면 대체 정보도 함께 고칩니다.

## 접근성

- 브라우저 기본 재생기라 재생·탐색·음량·전체 화면·자막 켜기를 키보드와 화면낭독기로 조작하고, 자막은 운영체제의 자막 크기·색 설정을 따릅니다. 자막 기본 모양은 KRDS 가이드대로 반투명 검은 배경에 흰 글자입니다.
- 제목은 미디어 영역(`figure`)의 이름이 됩니다. 화면에서 숨겨야 하면 `hide-title`을 지정합니다.
- 앱이 개발 모드일 때 자막과 원고가 모두 없거나(오디오는 원고가 없으면), 자동 재생(`autoplay`)을 켜면 콘솔에 경고합니다(Vue 경고, 배포 빌드에서는 출력하지 않음).

## 소리 없이도 내용을 이해하려면 무엇을 제공하나요? {#usage-tip}

말소리와 중요한 효과음을 자막으로 제공하고 영상에서만 보이는 절차는 [텍스트 목록](/components/text-list)으로도 정리하세요. 재생 전에는 영상 주제를 알 수 있도록 제목을 붙입니다.

## Vue에서 자막과 영상 설명을 함께 제공하려면? {#implementation}

`KrdsMedia`의 `captions`에 자막 파일 주소를 넣고 `#transcript` 슬롯에 영상에서 보이는 변화와 소리를 글로 적습니다.

## API

## KrdsMedia

<ComponentApi name="KrdsMedia" />
