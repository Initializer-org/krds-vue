import {
  computed,
  defineComponent,
  h,
  Teleport,
  watch,
  onMounted,
  onBeforeUnmount,
  nextTick,
  ref,
  getCurrentInstance,
  type SlotsType
} from 'vue'

export type KrdsModalSize = 'small' | 'medium' | 'large'

export interface KrdsModalProps {
  modelValue?: boolean
  modalId?: string
  backdrop?: boolean
  size?: KrdsModalSize
  full?: boolean
  bottomSheet?: boolean
  persistent?: boolean
}

/** 열린 모달 (마지막이 맨 위). 브라우저에서만 채워지므로 서버 요청 사이에 새지 않는다 */
const openModals: { returnFocus: HTMLElement | null }[] = []
/** 첫 모달이 열리기 전의 body overflow */
let originalOverflow = ''

export default /* @__PURE__ */ defineComponent({
  name: 'KrdsModal',
  props: {
    /** 모달 표시 여부 (v-model) */
    modelValue: {
      type: Boolean,
      default: false
    },
    /** 모달 엘리먼트 ID */
    modalId: {
      type: String,
      default: undefined
    },
    /** 배경 딤(backdrop) 표시 여부 */
    backdrop: {
      type: Boolean,
      default: true
    },
    /** 모달 크기 */
    size: {
      type: String as () => KrdsModalSize,
      default: 'medium'
    },
    /** 전체 화면 모달 여부 */
    full: {
      type: Boolean,
      default: false
    },
    /** 하단 시트형 모달 여부 */
    bottomSheet: {
      type: Boolean,
      default: false
    },
    /** 배경 클릭·Esc 키로 닫히지 않는 지속형 모달 여부 */
    persistent: {
      type: Boolean,
      default: false
    }
  },
  /* eslint-disable @typescript-eslint/no-unused-vars -- 검증 함수 시그니처는 이벤트 타입 문서화용 */
  emits: {
    /** 모달이 열리거나 닫힐 때 (v-model) */
    'update:modelValue': (value: boolean) => true
  },
  /* eslint-enable @typescript-eslint/no-unused-vars */
  /* eslint-disable @typescript-eslint/no-explicit-any -- Vue SlotsType requires `any` for h() children compatibility */
  slots: Object as SlotsType<{
    /** 대화 상자의 목적을 알리는 제목 */
    title?: () => any
    /** 사용자가 확인하거나 입력할 대화 상자 본문 */
    default?: () => any
    /** 확인이나 취소 버튼을 배치하는 하단 영역 */
    footer?: () => any
  }>,
  /* eslint-enable @typescript-eslint/no-explicit-any */
  setup(props, { slots, emit }) {
    const uid = getCurrentInstance()?.uid
    const computedModalId = computed(() => props.modalId ?? `krds-modal-${uid}`)

    const open = computed({
      get: () => props.modelValue,
      set: value => emit('update:modelValue', value)
    })

    const titleId = computed(() => `tit_${computedModalId.value}`)

    const sizeClass = computed(() => {
      const sizeMap = {
        small: 'modal-sm',
        medium: 'modal-md',
        large: 'modal-lg'
      }
      return sizeMap[props.size]
    })

    const handleClose = () => {
      open.value = false
    }

    // 배경 스크롤 방지 및 포커스 트래핑
    const stackEntry: (typeof openModals)[number] = { returnFocus: null }
    const isTopModal = () => openModals[openModals.length - 1] === stackEntry
    const modalRef = ref<HTMLElement | null>(null)

    const getFocusableElements = (element: HTMLElement): HTMLElement[] => {
      const selector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      return Array.from(element.querySelectorAll(selector)).filter(
        el => !el.hasAttribute('disabled') && el.getAttribute('tabindex') !== '-1'
      ) as HTMLElement[]
    }

    const trapFocus = (event: KeyboardEvent) => {
      if (!modalRef.value || event.key !== 'Tab' || !isTopModal()) return

      const focusableElements = getFocusableElements(modalRef.value)
      if (focusableElements.length === 0) {
        event.preventDefault()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      const active = document.activeElement as HTMLElement | null
      const index = active ? focusableElements.indexOf(active) : -1

      // 열 때 초점을 받는 .modal-conts(tabindex="-1", 목록에 없음)에서 Shift+Tab, 모달 밖으로 나간 초점도 모달 안으로 돌린다
      if (event.shiftKey && index <= 0) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && (index === focusableElements.length - 1 || !modalRef.value.contains(active))) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    const handleKeydown = (event: KeyboardEvent) => {
      // 모달 안의 달력·도움말 등이 Esc로 자기를 닫았으면(preventDefault) 모달은 그대로 둔다
      if (event.key === 'Escape' && !event.defaultPrevented && !props.persistent && isTopModal()) {
        handleClose()
      }
    }

    const cleanupEffects = () => {
      const index = openModals.indexOf(stackEntry)
      const upper = openModals[index + 1]
      openModals.splice(index, 1)
      if (openModals.length === 0) document.body.style.overflow = originalOverflow
      document.removeEventListener('keydown', trapFocus)
      document.removeEventListener('keydown', handleKeydown)
      // 위에 다른 모달이 열려 있으면 초점을 뺏지 않고, 그 모달이 닫힐 때 돌아갈 곳만 넘긴다
      if (upper) upper.returnFocus = stackEntry.returnFocus
      else stackEntry.returnFocus?.focus()
      stackEntry.returnFocus = null
      modalRef.value = null
    }

    const applyEffects = async () => {
      if (openModals.length === 0) originalOverflow = document.body.style.overflow
      openModals.push(stackEntry)
      document.body.style.overflow = 'hidden'
      stackEntry.returnFocus = document.activeElement as HTMLElement

      await nextTick()

      const modalElement = document.getElementById(computedModalId.value)
      if (modalElement) {
        modalRef.value = modalElement

        const modalConts = modalElement.querySelector('.modal-conts') as HTMLElement
        if (modalConts) {
          modalConts.setAttribute('tabindex', '-1')
          modalConts.focus()
        }

        document.addEventListener('keydown', trapFocus)
        document.addEventListener('keydown', handleKeydown)
      }
    }

    // DOM 효과는 마운트 이후에만 적용한다 (SSR 안전).
    // 닫힘 정리는 열린 상태에서 닫힐 때만 실행해, 닫힌 모달이 body overflow를 덮어쓰지 않게 한다.
    watch(
      () => props.modelValue,
      newValue => (newValue ? applyEffects() : cleanupEffects())
    )

    onMounted(() => {
      if (props.modelValue) applyEffects()
    })

    onBeforeUnmount(() => {
      if (props.modelValue) {
        cleanupEffects()
      }
    })

    return () => {
      if (!open.value) return null

      const modalAttrs: Record<string, string | boolean | undefined> = {
        id: computedModalId.value,
        class: 'krds-modal fade in shown',
        role: 'dialog',
        'aria-modal': true,
        'aria-labelledby': titleId.value
      }

      if (props.full) {
        modalAttrs['data-type'] = 'full'
      } else if (props.bottomSheet) {
        modalAttrs['data-type'] = 'bottom-sheet'
      }

      return h(
        Teleport,
        { to: 'body' },
        h('section', modalAttrs, [
          h('div', { class: `modal-dialog ${sizeClass.value}` }, [
            h(
              'div',
              { class: 'modal-content' },
              [
                // modal title
                slots.title
                  ? h('div', { class: 'modal-header' }, [h('h2', { id: titleId.value, class: 'modal-title' }, slots.title())])
                  : null,
                // modal contents
                h('div', { class: 'modal-conts' }, [h('div', { class: 'conts-area' }, slots.default?.())]),
                // modal btn
                slots.footer ? h('div', { class: 'modal-btn btn-wrap' }, slots.footer()) : null,
                // close button
                h(
                  'button',
                  {
                    type: 'button',
                    class: 'krds-btn medium icon btn-close close-modal',
                    onClick: handleClose
                  },
                  [h('span', { class: 'sr-only' }, '닫기'), h('i', { class: 'svg-icon ico-popup-close' })]
                )
              ].filter(Boolean)
            )
          ]),
          h('div', {
            class: props.backdrop ? 'modal-back in' : 'modal-back',
            onClick: props.persistent ? undefined : handleClose
          })
        ])
      )
    }
  }
})
