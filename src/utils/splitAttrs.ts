import type { StyleValue } from 'vue'

/** 추가 속성에서 class·style은 바깥 틀(root), 나머지 속성과 리스너는 실제 입력 요소(field)에 붙도록 나눈다 */
export const splitAttrs = ({ class: className, style, ...field }: Record<string, unknown>) => ({
  root: { class: className, style: style as StyleValue },
  field
})
