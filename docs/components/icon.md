<script setup>
import Basic from './demos/icon/Basic.vue'
import Gallery from './demos/icon/Gallery.vue'
</script>

# 아이콘 Icon

`KrdsIcon`으로 KRDS 아이콘을 표시합니다. 아이콘이 의미를 전달할 때는 부모 요소에 대체 문구를 제공합니다.

## 기본

`<i class="svg-icon ico-help">`로 렌더링됩니다. 아이콘에는 대체 텍스트가 없으므로 아이콘만으로 의미를 전달할 때는 `sr-only` 텍스트를 함께 제공합니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/icon/Basic.vue

## 아이콘 목록

<div class="demo vp-raw"><Gallery /></div>

<<< ./demos/icon/Gallery.vue

## 아이콘만 있는 버튼에 이름을 어떻게 붙이나요? {#usage-tip}

돋보기 모양만으로 동작을 전달하기 어렵습니다. [버튼](/components/button)에 ‘검색’처럼 동작을 설명하는 접근 가능한 이름을 주고 장식 아이콘은 중복해서 읽히지 않게 합니다.

## Vue에서 데이터로 아이콘을 바꾸려면? {#implementation}

`<KrdsIcon :name="iconName" />`으로 연결하고 `iconName`에는 `ico-help`처럼 아이콘 목록의 이름을 사용하세요.

## API

## KrdsIcon

<ComponentApi name="KrdsIcon" />
