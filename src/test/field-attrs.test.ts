import { describe, expect, it, vi } from 'vitest'
import { render, userEvent } from '@/test/utils'

const fields = [
  ['KrdsInput', '', 'input'],
  ['KrdsTextarea', '', 'textarea'],
  ['KrdsSelect', '', 'select'],
  ['KrdsDateInput', '', 'input'],
  ['KrdsRangeSlider', 'label="범위"', 'input'],
  ['KrdsQuantityToggle', 'label="수량"', '[role="spinbutton"]']
]

describe('입력 컴포넌트의 추가 속성', () => {
  it.each(fields)('%s: 실제 입력 요소에 한 번만 붙고 style은 바깥 틀에 남음', async (name, props, selector) => {
    const onClick = vi.fn()
    const { container } = render({
      setup: () => ({ onClick }),
      template: `<${name} ${props} aria-describedby="hint" data-test="field" style="width: 50%" @click="onClick" />`
    })
    const root = container.firstElementChild as HTMLElement
    const field = container.querySelector(selector)!
    expect(container.querySelectorAll('[data-test]')).toHaveLength(1)
    expect(field).toHaveAttribute('data-test', 'field')
    expect(field).toHaveAttribute('aria-describedby', 'hint')
    expect(root).not.toBe(field)
    expect(root.style.width).toBe('50%')
    await userEvent.click(field)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('class 속성이 없는 컴포넌트는 class도 바깥 틀에 남음', () => {
    const { container } = render({ template: `<KrdsRangeSlider label="범위" class="custom" />` })
    expect(container.firstElementChild).toHaveClass('krds-range-slider', 'custom')
  })
})
