import { defineComponent, computed, h, useId, mergeProps, type StyleValue } from 'vue'
import type { BaseFormProps } from '@/types'
import { classProp } from '@/utils/classProp'

/**
 * KRDS ToggleSwitch 컴포넌트 속성
 */
export interface KrdsToggleSwitchProps extends BaseFormProps {
  /** 모델 값 */
  modelValue?: boolean
  /** 비활성화 여부 */
  disabled?: boolean
  /** 스위치 라벨 */
  label?: string
  /** 크기 */
  size?: 'medium' | 'large'
}

/**
 * KRDS ToggleSwitch 컴포넌트 이벤트
 */
export interface KrdsToggleSwitchEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'change', value: boolean): void
}

export default /* @__PURE__ */ defineComponent({
  name: 'KrdsToggleSwitch',
  // style만 바깥 틀에, 나머지 속성과 리스너는 실제 input에 한 번만 붙인다
  inheritAttrs: false,
  props: {
    /** 모델 값 */
    modelValue: {
      type: Boolean,
      default: false
    },
    /** 비활성화 여부 */
    disabled: {
      type: Boolean,
      default: false
    },
    /** 스위치 라벨 */
    label: {
      type: String,
      default: undefined
    },
    /** 크기 */
    size: {
      type: String as () => 'medium' | 'large',
      default: 'medium',
      validator: (value: string) => ['medium', 'large'].includes(value)
    },
    /** 폼 필드 이름 */
    name: {
      type: String,
      default: undefined
    },
    /** 필수 입력 여부 */
    required: {
      type: Boolean,
      default: false
    },
    /** 읽기 전용 여부 */
    readonly: {
      type: Boolean,
      default: false
    },
    /** CSS 클래스 */
    class: classProp,
    /** HTML ID */
    id: {
      type: String,
      default: undefined
    }
  },
  /* eslint-disable @typescript-eslint/no-unused-vars -- 검증 함수 시그니처는 이벤트 타입 문서화용 */
  emits: {
    /** 켜짐 상태가 바뀔 때 (v-model) */
    'update:modelValue': (value: boolean) => true,
    /** 켜거나 껐을 때 */
    change: (value: boolean) => true
  },
  /* eslint-enable @typescript-eslint/no-unused-vars */
  setup(props, { emit, attrs }) {
    const generatedInputId = `toggle-switch-${useId()}`

    /**
     * 스위치 상태 계산
     */
    const isChecked = computed(() => props.modelValue)

    /**
     * 스위치 컨테이너 클래스 계산
     */
    const containerClasses = computed(() => {
      return ['krds-form-toggle-switch', props.size, props.class]
    })

    /**
     * 스위치 토글 핸들러
     */
    const handleToggle = (event: Event) => {
      if (props.disabled) {
        return
      }

      const target = event.target as HTMLInputElement
      const newValue = target.checked

      emit('update:modelValue', newValue)
      emit('change', newValue)
    }

    /**
     * input ID 생성
     */
    const inputId = computed(() => {
      return props.id || generatedInputId
    })

    return () => {
      const { style, ...inputAttrs } = attrs

      return h(
        'div',
        {
          class: containerClasses.value,
          style: style as StyleValue
        },
        [
          h(
            'input',
            mergeProps(
              {
                type: 'checkbox',
                id: inputId.value,
                name: props.name,
                checked: isChecked.value,
                disabled: props.disabled,
                onChange: handleToggle
              },
              inputAttrs
            )
          ),
          h(
            'label',
            {
              for: inputId.value
            },
            [
              h(
                'span',
                {
                  class: 'switch-toggle'
                },
                [h('i')]
              ),
              props.label || ''
            ]
          )
        ]
      )
    }
  }
})
