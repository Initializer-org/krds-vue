import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { expectNoA11yViolations, render, screen, userEvent, waitFor } from '@/test/utils'

describe('KrdsToggleSwitch', () => {
  it('기본: 클릭으로 켜짐·꺼짐 전환', async () => {
    render({
      setup() {
        const args = { label: 'switch : default' }
        const checked = ref(false)
        return { args, checked }
      },
      template: `
        <div>
          <KrdsToggleSwitch v-model="checked" v-bind="args" />
          <p style="margin-top: 1rem;">현재 상태: {{ checked ? '켜짐' : '꺼짐' }}</p>
        </div>
      `
    })
    const toggle = screen.getByRole('checkbox')

    expect(toggle).not.toBeChecked()

    await userEvent.click(toggle)
    expect(toggle).toBeChecked()

    await userEvent.click(toggle)
    expect(toggle).not.toBeChecked()
    await expectNoA11yViolations()
  })

  it('크기', async () => {
    render({
      setup() {
        const mediumChecked = ref(false)
        const largeChecked = ref(false)
        return { mediumChecked, largeChecked }
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <KrdsToggleSwitch v-model="mediumChecked" size="medium" label="Medium 크기 스위치 (기본)" />
          <KrdsToggleSwitch v-model="largeChecked" size="large" label="Large 크기 스위치" />
        </div>
      `
    })
    await expectNoA11yViolations()
  })

  it('키보드 초점이 레이블에 보이고, 클릭 리스너는 한 번만 불림', async () => {
    const clicks: Event[] = []
    render({
      setup: () => ({ onClick: (event: Event) => clicks.push(event) }),
      template: `<KrdsToggleSwitch label="알림 받기" @click="onClick" />`
    })
    const input = screen.getByRole('checkbox', { name: '알림 받기' })
    const label = screen.getByText('알림 받기')
    await userEvent.tab()
    expect(input).toHaveFocus()
    await waitFor(() => expect(getComputedStyle(label).boxShadow).not.toBe('none'))
    await userEvent.keyboard(' ')
    expect(clicks).toHaveLength(1)
  })
})
