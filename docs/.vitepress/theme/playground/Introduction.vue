<script setup lang="ts">
  import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
  import { KrdsButton } from '@krds.ui/vue'
  import { introductions, slides } from './introduction'

  const props = defineProps<{ language: string }>()
  const copy = computed(() => introductions.find(item => item.code === props.language) ?? introductions[0])
  const index = ref(0)
  const slide = computed(() => slides[index.value])
  const move = (delta: number) => {
    index.value = (index.value + delta + slides.length) % slides.length
  }

  // KrdsTts의 음성 언어는 한국어로 고정돼 있어 소개문에는 선택한 언어를 직접 전달한다.
  const supported = ref(false)
  const reading = ref(false)
  const failed = ref(false)
  let speech: SpeechSynthesisUtterance | null = null
  onMounted(() => {
    supported.value = !!window.speechSynthesis && !!window.SpeechSynthesisUtterance
  })

  function stop() {
    if (!speech) return
    speech.onend = speech.onerror = null
    speech = null
    window.speechSynthesis.cancel()
    reading.value = false
  }

  function listen() {
    if (speech) return stop()
    const { intro, notice, code } = copy.value
    speech = new SpeechSynthesisUtterance(intro + ' ' + notice)
    speech.lang = code
    speech.onend = () => {
      reading.value = false
      speech = null
    }
    speech.onerror = () => {
      reading.value = false
      failed.value = true
      speech = null
    }
    failed.value = false
    reading.value = true
    window.speechSynthesis.speak(speech)
  }
  watch(copy, () => {
    stop()
    failed.value = false
  })
  onBeforeUnmount(stop)
</script>

<template>
  <div class="pg-title-row">
    <h1 class="pg-title" :lang="copy.code">{{ copy.title }}</h1>
    <div v-if="supported">
      <KrdsButton variant="tertiary" size="small" @click="listen">
        <i class="svg-icon" :class="reading ? 'ico-stop' : 'ico-volume'" aria-hidden="true"></i>{{ reading ? '읽기 중지' : '안내 듣기' }}
      </KrdsButton>
      <p v-if="failed" role="status">이 기기에서 선택한 언어를 읽을 수 없습니다.</p>
    </div>
  </div>
  <div class="pg-intro" :lang="copy.code" aria-live="polite">
    <p>{{ copy.intro }}</p>
    <p>{{ copy.notice }}</p>
  </div>
  <section class="pg-notice" aria-label="체험 안내" aria-roledescription="슬라이드">
    <div aria-live="polite" aria-atomic="true">
      <h2>{{ slide.title }}</h2>
      <p>{{ slide.text }}</p>
      <a :href="slide.href">{{ slide.link }} <i class="svg-icon ico-angle right" aria-hidden="true"></i></a>
    </div>
    <div class="pg-row">
      <button type="button" aria-label="이전 안내" @click="move(-1)"><i class="svg-icon ico-angle left" aria-hidden="true"></i></button>
      <span>{{ index + 1 }} / {{ slides.length }}</span>
      <button type="button" aria-label="다음 안내" @click="move(1)"><i class="svg-icon ico-angle right" aria-hidden="true"></i></button>
    </div>
  </section>
</template>
