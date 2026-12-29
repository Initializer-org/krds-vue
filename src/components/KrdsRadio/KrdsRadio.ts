import { defineComponent, computed, h, SlotsType, useId, mergeProps, type VNode, type StyleValue } from 'vue'
import type { BaseFormProps } from '@/types'
import { classProp } from '@/utils/classProp'

/**
 * KRDS Radio 컴포넌트 속성
 */
export interface KrdsRadioProps extends BaseFormProps {
  /** 모델 값 */
  modelValue?: string | number | boolean
  /** 라디오 값 */
  value: string | number | boolean
  /** 비활성화 여부 */
  disabled?: boolean
  /** 크기 */
  size?: 'medium' | 'large'
  /** Chip 스타일 여부 */
  chip?: boolean
}

/**
 * KRDS Radio 컴포넌트 이벤트
 */
export interface KrdsRadioEmits {
  (e: 'update:modelValue', value: string | number | boolean): void
}

export default /* @__PURE__ */ defineComponent({
  name: 'KrdsRadio',
  // style만 바깥 틀에, 나머지 속성과 리스너는 실제 input에 한 번만 붙인다
  inheritAttrs: false,
  props: {
    /** 모델 값 */
    modelValue: {
      type: [String, Number, Boolean],
      default: undefined
    },
    /** 라디오 값 */
    value: {
      type: [String, Number, Boolean],
      required: true
    },
    /** 비활성화 여부 */
    disabled: {
      type: Boolean,
      default: false
    },
    /** 크기 */
    size: {
      type: String as () => 'medium' | 'large',
      default: 'medium',
      validator: (value: string) => ['medium', 'large'].includes(value)
    },
    /** Chip 스타일 여부 */
    chip: {
      type: Boolean,
      default: false
    },
    /** 폼 필드 이름 */
    name: {
      type: String,
      default: undefined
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
    /** 이 항목을 선택할 때 (항목 value, v-model) */
    'update:modelValue': (value: string | number | boolean) => true
  },
  /* eslint-enable @typescript-eslint/no-unused-vars */
  slots: Object as SlotsType<{
    /** 라디오 버튼 옆에 표시할 선택지 이름 */
    default?: () => VNode[]
    /** 선택지의 적용 대상이나 조건에 대한 설명 */
    description?: () => VNode[]
  }>,
  setup(props, { emit, attrs, slots }) {
    const generatedInputId = `radio-${useId()}`

    /**
     * 선택 상태 계산
     */
    const isChecked = computed(() => {
      return props.modelValue === props.value
    })

    /**
     * 컨테이너 클래스 계산
     */
    const containerClasses = computed(() => {
      const baseClass = props.chip ? 'krds-form-chip' : 'krds-form-check'
      return [baseClass, props.size, props.class]
    })

    /**
     * 라디오 변경 핸들러
     */
    const handleChange = (event: Event) => {
      if (props.disabled) {
        return
      }

      const target = event.target as HTMLInputElement
      if (target.checked) {
        emit('update:modelValue', props.value)
      }
    }

    /**
     * input ID 생성
     */
    const inputId = computed(() => {
      return props.id || generatedInputId
    })

    /**
     * name 속성 계산
     */
    const inputName = computed(() => {
      return props.name
    })

    return () => {
      const { style, ...inputAttrs } = attrs
      const children = [
        h(
          'input',
          mergeProps(
            {
              type: 'radio',
              id: inputId.value,
              name: inputName.value,
              value: String(props.value),
              checked: isChecked.value,
              disabled: props.disabled,
              onChange: handleChange
            },
            inputAttrs
          )
        ),
        h(
          'label',
          {
            for: inputId.value
          },
          slots.default?.()
        )
      ]

      // description 슬롯이 있고 chip이 false일 때만 추가
      if (slots.description && !props.chip) {
        children.push(h('div', { class: 'krds-form-check-cnt' }, h('p', { class: 'krds-form-check-p' }, slots.description())))
      }

      return h(
        'div',
        {
          class: containerClasses.value,
          style: style as StyleValue
        },
        children
      )
    }
  }
})
