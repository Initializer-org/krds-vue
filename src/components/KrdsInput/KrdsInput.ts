import { defineComponent, computed, h } from 'vue'
import type { SlotsType, VNode } from 'vue'
import type { BaseFormProps, InputType, KrdsClassValue, Size } from '@/types'
import KrdsSpinner from '@/components/KrdsSpinner/KrdsSpinner'
import { classProp } from '@/utils/classProp'

/**
 * KRDS Input 컴포넌트 속성
 */
export interface KrdsInputProps extends BaseFormProps {
  /** 입력값 */
  modelValue?: string | number
  /** 입력 타입 */
  type?: InputType
  /** 입력 크기 */
  size?: Size
  /** 플레이스홀더 */
  placeholder?: string
  /** 최대 글자 수 */
  maxlength?: number
  /** 최소 글자 수 */
  minlength?: number
  /** 최대값 (number 타입용) */
  max?: number
  /** 최소값 (number 타입용) */
  min?: number
  /** 단계값 (number 타입용) */
  step?: number
  /** 자동완성 */
  autocomplete?: string
  /** 자동 포커스 */
  autofocus?: boolean
  /** 비활성화 여부 */
  disabled?: boolean
  /** 입력 상태 */
  state?: 'default' | 'error' | 'success' | 'information'
  /** 아이콘 (있을 때 btn-ico-wrap 클래스 적용) */
  icon?: boolean
  /** 로딩 상태 */
  loading?: boolean
}

/**
 * KRDS Input 컴포넌트 이벤트
 */
export interface KrdsInputEmits {
  (e: 'update:modelValue', value: string | number): void
  (e: 'input', event: Event): void
  (e: 'change', event: Event): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
  (e: 'keydown', event: KeyboardEvent): void
  (e: 'keyup', event: KeyboardEvent): void
}

export default /* @__PURE__ */ defineComponent({
  name: 'KrdsInput',
  props: {
    /** 입력값 */
    modelValue: {
      type: [String, Number],
      default: undefined
    },
    /** 입력 타입 */
    type: {
      type: String as () => InputType,
      default: 'text'
    },
    /** 입력 크기 */
    size: {
      type: String as () => Size,
      default: undefined
    },
    /** 플레이스홀더 */
    placeholder: {
      type: String,
      default: undefined
    },
    /** 최대 글자 수 */
    maxlength: {
      type: Number,
      default: undefined
    },
    /** 최소 글자 수 */
    minlength: {
      type: Number,
      default: undefined
    },
    /** 최대값 (number 타입용) */
    max: {
      type: Number,
      default: undefined
    },
    /** 최소값 (number 타입용) */
    min: {
      type: Number,
      default: undefined
    },
    /** 단계값 (number 타입용) */
    step: {
      type: Number,
      default: undefined
    },
    /** 자동완성 */
    autocomplete: {
      type: String,
      default: undefined
    },
    /** 자동 포커스 */
    autofocus: {
      type: Boolean,
      default: false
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
    /** 아이콘 (있을 때 btn-ico-wrap 클래스 적용) */
    icon: {
      type: Boolean,
      default: false
    },
    /** 로딩 상태 */
    loading: {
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
    /** 입력값이 바뀔 때 (v-model) */
    'update:modelValue': (value: string | number) => true,
    /** 입력할 때 (네이티브 input) */
    input: (event: Event) => true,
    /** 값이 확정됐을 때 (네이티브 change) */
    change: (event: Event) => true,
    /** 초점을 받았을 때 */
    focus: (event: FocusEvent) => true,
    /** 초점을 잃었을 때 */
    blur: (event: FocusEvent) => true,
    /** 키를 눌렀을 때 */
    keydown: (event: KeyboardEvent) => true,
    /** 키를 뗐을 때 */
    keyup: (event: KeyboardEvent) => true
  },
  /* eslint-enable @typescript-eslint/no-unused-vars */
  slots: Object as SlotsType<{
    /** 입력 필드 안쪽 버튼 (icon 속성과 함께, 여러 개면 KrdsButtonGroup) */
    default?(): VNode[]
  }>,
  setup(props, { emit, slots }) {
    /**
     * 입력 필드 클래스 계산
     */
    const inputClasses = computed(() => {
      const classes: KrdsClassValue[] = ['krds-input']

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
     * 입력 이벤트 핸들러
     */
    const handleInput = (event: Event) => {
      const target = event.target as HTMLInputElement
      // 빈 칸과 '-'만 입력한 순간은 0이 아니라 빈 값으로 둔다
      const value = props.type === 'number' && target.value !== '' ? Number(target.value) : target.value
      emit('update:modelValue', value)
      emit('input', event)
    }

    /**
     * 변경 이벤트 핸들러
     */
    const handleChange = (event: Event) => {
      emit('change', event)
    }

    /**
     * 포커스 이벤트 핸들러
     */
    const handleFocus = (event: FocusEvent) => {
      emit('focus', event)
    }

    /**
     * 블러 이벤트 핸들러
     */
    const handleBlur = (event: FocusEvent) => {
      emit('blur', event)
    }

    /**
     * 키다운 이벤트 핸들러
     */
    const handleKeydown = (event: KeyboardEvent) => {
      emit('keydown', event)
    }

    /**
     * 키업 이벤트 핸들러
     */
    const handleKeyup = (event: KeyboardEvent) => {
      emit('keyup', event)
    }

    /**
     * 입력 필드 속성 계산
     */
    const inputProps = computed(() => {
      const attrs: Record<string, unknown> = {
        type: props.type,
        class: inputClasses.value,
        value: props.modelValue,
        placeholder: props.placeholder,
        name: props.name,
        id: props.id,
        required: props.required,
        readonly: props.readonly,
        disabled: props.disabled,
        autocomplete: props.autocomplete,
        autofocus: props.autofocus,
        onInput: handleInput,
        onChange: handleChange,
        onFocus: handleFocus,
        onBlur: handleBlur,
        onKeydown: handleKeydown,
        onKeyup: handleKeyup
      }

      // 문자 길이 제한
      if (props.maxlength !== undefined) {
        attrs.maxlength = props.maxlength
      }
      if (props.minlength !== undefined) {
        attrs.minlength = props.minlength
      }

      // 숫자 범위 및 단계
      if (props.type === 'number') {
        if (props.max !== undefined) {
          attrs.max = props.max
        }
        if (props.min !== undefined) {
          attrs.min = props.min
        }
        if (props.step !== undefined) {
          attrs.step = props.step
        }
      }

      return attrs
    })

    /**
     * form-conts 클래스 계산
     */
    const formContsClasses = computed(() => {
      const classList = ['form-conts']

      if (props.state !== 'default') {
        classList.push(`is-${props.state}`)
      }

      if (props.icon) {
        classList.push('btn-ico-wrap')
      }

      return classList
    })

    return () => {
      const children = [h('input', inputProps.value)]

      // 로딩 상태일 때 스피너 추가
      if (props.loading) {
        return h('div', { class: formContsClasses.value }, [h('div', { class: 'form-spinner' }, [...children, h(KrdsSpinner)])])
      }

      // 디폴트 슬롯이 있으면 추가 (아이콘 버튼들)
      if (slots.default) {
        children.push(...slots.default())
      }

      return h('div', { class: formContsClasses.value }, children)
    }
  }
})
