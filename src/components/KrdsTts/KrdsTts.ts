import { defineComponent, ref, h, onBeforeUnmount } from 'vue'
import type { BaseComponentProps } from '@/types'
import { classProp } from '@/utils/classProp'

/**
 * TTS 사이즈 타입
 */
export type TtsSize = 'xsmall' | 'small' | 'medium'

/**
 * TTS 아이콘 타입
 */
export type TtsIcon = 'volume' | 'play'

/**
 * KRDS TTS 컴포넌트 속성
 */
export interface KrdsTtsProps extends BaseComponentProps {
  /** 읽어줄 텍스트 */
  text: string
  /** 레이블 텍스트 (미지정 시 아이콘만 표시) */
  label?: string
  /** 버튼 크기 */
  size?: TtsSize
  /** 아이콘 타입 */
  icon?: TtsIcon
  /** 비활성화 여부 */
  disabled?: boolean
}

/**
 * KRDS TTS 컴포넌트 이벤트
 */
export interface KrdsTtsEmits {
  (e: 'play', text: string): void
  (e: 'pause'): void
  (e: 'end'): void
  (e: 'error', error: Error): void
}

// speechSynthesis.cancel()은 창 전체에 적용되므로 현재 읽기를 시작한 버튼만 취소한다.
let stopActiveSpeech: (() => void) | undefined

export default /* @__PURE__ */ defineComponent({
  name: 'KrdsTts',
  props: {
    /** 읽어줄 텍스트 */
    text: {
      type: String,
      required: true
    },
    /** 레이블 텍스트 (미지정 시 아이콘만 표시) */
    label: {
      type: String,
      default: undefined
    },
    /** 버튼 크기 */
    size: {
      type: String as () => TtsSize,
      default: 'medium'
    },
    /** 아이콘 타입 */
    icon: {
      type: String as () => TtsIcon,
      default: 'volume'
    },
    /** 비활성화 여부 */
    disabled: {
      type: Boolean,
      default: false
    },
    /** CSS 클래스 */
    class: classProp
  },
  /* eslint-disable @typescript-eslint/no-unused-vars -- 검증 함수 시그니처는 이벤트 타입 문서화용 */
  emits: {
    /** 읽기를 시작했을 때 (읽는 문장) */
    play: (text: string) => true,
    /** 일시 정지했을 때 */
    pause: () => true,
    /** 읽기가 끝났을 때 */
    end: () => true,
    /** 음성 합성을 지원하지 않거나 읽기에 실패했을 때 */
    error: (error: Error) => true
  },
  /* eslint-enable @typescript-eslint/no-unused-vars */
  setup(props, { emit }) {
    const isPlaying = ref(false)
    let utterance: SpeechSynthesisUtterance | null = null

    const resetSpeech = () => {
      utterance = null
      isPlaying.value = false
      stopActiveSpeech = undefined
    }

    const stopSpeech = () => {
      if (stopActiveSpeech !== stopSpeech) return
      resetSpeech()
      window.speechSynthesis.cancel()
    }

    const toggleTts = () => {
      if (props.disabled) return

      if (utterance) {
        stopSpeech()
        emit('pause')
        return
      }

      if (typeof window === 'undefined' || !window.speechSynthesis) {
        emit('error', new Error('SpeechSynthesis API is not supported'))
        return
      }

      stopActiveSpeech?.()
      const current = new SpeechSynthesisUtterance(props.text)
      current.lang = 'ko-KR'
      utterance = current
      stopActiveSpeech = stopSpeech

      // 취소한 음성의 지연 이벤트가 다음 읽기 상태를 바꾸지 않게 한다.
      current.onstart = () => {
        if (utterance === current) isPlaying.value = true
      }

      current.onend = () => {
        if (utterance !== current) return
        resetSpeech()
        emit('end')
      }

      current.onerror = event => {
        if (utterance !== current) return
        resetSpeech()
        if (event.error !== 'canceled') {
          emit('error', new Error(event.error))
        }
      }

      window.speechSynthesis.speak(current)
      emit('play', props.text)
    }

    onBeforeUnmount(stopSpeech)

    return () => {
      const play = props.icon === 'play'
      const icon = isPlaying.value ? 'ico-stop' : play ? 'ico-play' : 'ico-volume'
      const children = [h('span', { class: 'krds-tts-icon', 'aria-hidden': 'true' }, [h('i', { class: `svg-icon ${icon}` })])]

      if (props.label) {
        children.push(h('span', { class: 'krds-tts-text' }, props.label))
      }

      return h(
        'button',
        {
          type: 'button',
          class: ['krds-tts', props.size, isPlaying.value ? 'pause' : play && 'play', props.class],
          disabled: props.disabled || undefined,
          onClick: toggleTts
        },
        children
      )
    }
  }
})
