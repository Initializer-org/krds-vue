import { defineComponent, h, SlotsType, type VNode } from 'vue'
import type { BaseComponentProps } from '@/types'

/**
 * KRDS StructuredList 컴포넌트 속성
 */
export interface KrdsStructuredListProps extends BaseComponentProps {
  /** 전체 타입 여부 */
  full?: boolean
}

export default /* @__PURE__ */ defineComponent({
  name: 'KrdsStructuredList',
  props: {
    /** 전체 타입 여부 */
    full: {
      type: Boolean,
      default: true
    }
  },
  slots: Object as SlotsType<{
    /** 여러 항목을 넣을 때 쓰는 `<li class="structured-item">` 목록 (있으면 card 슬롯 대신 렌더) */
    default?: () => VNode[]
    /** 카드 상단의 분류와 상태 배지 */
    cardTop?: () => VNode[]
    /** 항목 제목과 상세 설명을 포함하는 본문 */
    cardBody?: () => VNode[]
    /** 카드 하단에 표시할 부가 정보나 태그 */
    cardBtm?: () => VNode[]
    /** 각 항목에 대한 상세 보기나 신청 버튼 */
    cardBtn?: () => VNode[]
  }>,
  setup(props, { slots }) {
    return () => {
      const cardTop = slots.cardTop?.()
      const cardBody = slots.cardBody?.()
      const cardBtm = slots.cardBtm?.()
      const cardBtn = slots.cardBtn?.()

      // 구조화된 슬롯들로 단일 아이템 생성
      const structuredItem = h('li', { class: 'structured-item' }, [
        h(
          'div',
          { class: 'in' },
          [
            cardTop && h('div', { class: 'card-top' }, cardTop),
            cardBody && h('div', { class: 'card-body' }, cardBody),
            cardBtm && h('div', { class: 'card-btm' }, cardBtm),
            cardBtn && h('div', { class: 'card-btn' }, cardBtn)
          ].filter(Boolean)
        )
      ])

      return h(
        'ul',
        {
          class: ['krds-structured-list', props.full ? 'type-full' : '']
        },
        slots.default?.() ?? [structuredItem]
      )
    }
  }
})
