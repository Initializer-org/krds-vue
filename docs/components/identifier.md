<script setup>
import Basic from './demos/identifier/Basic.vue'
</script>

# 운영기관 식별자 Identifier

`KrdsIdentifier`의 기본 슬롯에 기관명을 포함한 문구를 넣어 사이트 운영 주체를 밝힙니다.

## 기본

푸터 가까이에 배치하고 서비스의 실제 운영기관에 맞게 슬롯 문구를 바꿉니다.

<div class="demo vp-raw"><Basic /></div>

<<< ./demos/identifier/Basic.vue

## 서비스 이름과 운영기관 이름이 다르면 무엇을 쓰나요? {#usage-tip}

운영 책임이 있는 기관의 정식 명칭을 씁니다. 문의 주소와 담당 부서는 [푸터](/components/footer)에 적어 누구에게 연락해야 하는지 알려 주세요.

## Vue에서 기관명이 바뀌면 문구를 어떻게 갱신하나요? {#implementation}

기본 슬롯에 <code v-pre>{{ agency }}</code>를 포함한 문장을 넣고 기관 설정에서 값을 가져옵니다. 이름을 불러오기 전에는 빈 기관명이 읽히지 않게 `v-if`를 사용하세요.

## API

## KrdsIdentifier

<ComponentApi name="KrdsIdentifier" />
