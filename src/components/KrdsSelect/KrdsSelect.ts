import { defineComponent, computed, h, mergeProps } from 'vue'
import type { SlotsType, VNode } from 'vue'
import type { BaseFormProps, Size } from '@/types'
import { classProp } from '@/utils/classProp'
import { splitAttrs } from '@/utils/splitAttrs'

/**
 * KRDS Select 옵션 타입
 */
export interface SelectOption {
  /** 옵션 값 */
  value: string | number
  /** 옵션 레이블 */
  label: string
  /** 비활성화 여부 */
  disabled?: boolean
}

/**
 * KRDS Select 컴포넌트 속성
 */
export interface KrdsSelectProps extends BaseFormProps {
  /** 선택된 값 */
  modelValue?: string | number | null
  /** 선택 크기 */
  size?: Size
  /** 타이틀 */
  title?: string
  /** 옵션 목록 */
  options?: SelectOption[]
  /** 플레이스홀더 */
  placeholder?: string
  /** 비활성화 여부 */
  disabled?: boolean
  /** 입력 상태 */
  state?: 'default' | 'error' | 'success' | 'information'
  /** 정렬 스타일 여부 */
  sort?: boolean
}

/**
 * KRDS Select 컴포넌트 이벤트
 */
export interface KrdsSelectEmits {
  (e: 'update:modelValue', value: string | number | null): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
}

export default /* @__PURE__ */ defineComponent({
  name: 'KrdsSelect',
  inheritAttrs: false,
  props: {
    /** 선택된 값 */
    modelValue: {
      type: [String, Number, null] as unknown as () => string | number | null,
      default: null
    },
    /** 선택 크기 */
    size: {
      type: String as () => Size,
      default: 'medium'
    },
    /** 타이틀 */
    title: {
      type: String,
      default: undefined
    },
    /** 옵션 목록 */
    options: {
      type: Array as () => SelectOption[],
      default: () => []
    },
    /** 플레이스홀더 */
    placeholder: {
      type: String,
      default: '선택'
    },
    /** 폼 필드 이름 */
    name: {
      type: String,
      default: undefined
    },
    /** 읽기 전용 여부 */
    readonly: {
      type: Boolean,
      default: false
    },
    /** 비활성화 여부 */
    disabled: {
      type: Boolean,
      default: false
    },
    /** 입력 상태 */
    state: {
      type: String as () => 'default' | 'error' | 'success' | 'information',
      default: 'default'
    },
    /** 정렬 스타일 여부 */
    sort: {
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
    /** 선택한 값이 바뀔 때 (v-model) */
    'update:modelValue': (value: string | number | null) => true,
    /** 초점을 받았을 때 */
    focus: (event: FocusEvent) => true,
    /** 초점을 잃었을 때 */
    blur: (event: FocusEvent) => true
  },
  /* eslint-enable @typescript-eslint/no-unused-vars */
  slots: Object as SlotsType<{
    /** 직접 넣는 option 요소 (options 속성과 함께 쓸 수 있음) */
    default?(): VNode[]
  }>,
  setup(props, { attrs, emit, slots }) {
    /**
     * Select 클래스 계산
     */
    const selectClasses = computed(() => {
      const classes = []

      // 정렬 스타일
      if (props.sort) {
        classes.push('krds-form-select-sort')
      } else {
        classes.push('krds-form-select')
      }

      // 크기 클래스
      if (props.size) {
        classes.push(props.size)
      }

      // 사용자 정의 클래스
      if (props.class) {
        classes.push(props.class)
      }

      return classes
    })

    /**
     * 변경 이벤트 핸들러
     */
    const handleChange = (event: Event) => {
      const target = event.target as HTMLSelectElement
      if (target.value === '') return emit('update:modelValue', null)
      // DOM 값은 항상 문자열이므로 options의 원래 값(숫자 포함)을 찾아 내보낸다. 슬롯 옵션은 문자열 그대로
      const option = props.options?.find(item => String(item.value) === target.value)
      emit('update:modelValue', option ? option.value : target.value)
    }

    /**
     * Select 속성 계산
     */
    const selectProps = computed(() => {
      return {
        class: selectClasses.value,
        value: props.modelValue ?? '',
        title: props.title || props.placeholder,
        name: props.name,
        id: props.id,
        disabled: props.disabled || props.readonly,
        onChange: handleChange,
        onFocus: (event: FocusEvent) => emit('focus', event),
        onBlur: (event: FocusEvent) => emit('blur', event)
      }
    })

    /**
     * form-conts 클래스 계산
     */
    const formContsClasses = computed(() => {
      const classList = ['form-conts']

      if (props.state !== 'default') {
        classList.push(`is-${props.state}`)
      }

      return classList
    })

    /**
     * 옵션 렌더링
     */
    const renderOptions = () => {
      const optionElements = []

      // 플레이스홀더 옵션 (값이 없을 때만)
      if (props.placeholder && !props.modelValue) {
        optionElements.push(h('option', { value: '', disabled: true, selected: true }, props.placeholder))
      }

      // 옵션 목록
      if (props.options && props.options.length > 0) {
        props.options.forEach(option => {
          optionElements.push(
            h(
              'option',
              {
                value: option.value,
                disabled: option.disabled,
                selected: option.value === props.modelValue
              },
              option.label
            )
          )
        })
      }

      // 슬롯으로 전달된 옵션들
      if (slots.default) {
        optionElements.push(...slots.default())
      }

      return optionElements
    }

    return () => {
      // 정렬형은 select가 가장 바깥 요소라 모든 속성을 받는다
      if (props.sort) return h('select', mergeProps(selectProps.value, attrs), renderOptions())

      const { root, field } = splitAttrs(attrs)
      return h('div', mergeProps({ class: formContsClasses.value }, root), [
        h('select', mergeProps(selectProps.value, field), renderOptions())
      ])
    }
  }
})
