import { afterEach, describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations, render, screen, userEvent, waitFor } from '@/test/utils'
import KrdsTts from '../KrdsTts'

// 브라우저의 음성 엔진 유무나 실제 재생 시간에 의존하지 않고 시작·종료 시점을 제어한다.
const mockSpeech = () => {
  const cancel = vi.spyOn(window.speechSynthesis, 'cancel').mockImplementation(() => {})
  const speak = vi.spyOn(window.speechSynthesis, 'speak').mockImplementation(() => {})
  return { cancel, speak }
}

afterEach(() => vi.restoreAllMocks())

describe('KrdsTts', () => {
  it('재생 중 다시 누르면 정지하고 이전 음성의 늦은 종료가 새 재생에 영향을 주지 않음', async () => {
    const { cancel, speak } = mockSpeech()
    const { emitted } = render(KrdsTts, { props: { text: '안내', label: '듣기' } })
    const button = screen.getByRole('button', { name: '듣기' })
    await userEvent.click(button)
    const first = speak.mock.calls[0][0]
    first.dispatchEvent(new Event('start'))
    await userEvent.click(button)
    expect(emitted('pause')).toHaveLength(1)
    expect(cancel).toHaveBeenCalledOnce()

    await userEvent.click(button)
    const second = speak.mock.calls[1][0]
    second.dispatchEvent(new Event('start'))
    first.dispatchEvent(new Event('end'))
    await waitFor(() => expect(button).toHaveClass('pause'))
    expect(emitted('end')).toBeUndefined()
    second.dispatchEvent(new Event('end'))
    await waitFor(() => expect(button).not.toHaveClass('pause'))
    expect(emitted('end')).toHaveLength(1)
    await expectNoA11yViolations()
  })

  it('재생하지 않은 버튼을 제거해도 진행 중인 음성은 유지하고 재생 버튼을 제거하면 취소함', async () => {
    const { cancel, speak } = mockSpeech()
    const active = render(KrdsTts, { props: { text: '안내', label: '듣기' } })
    const idle = render(KrdsTts, { props: { text: '대기', label: '다른 버튼' } })
    await userEvent.click(screen.getByRole('button', { name: '듣기' }))
    speak.mock.calls[0][0].dispatchEvent(new Event('start'))
    cancel.mockClear()
    idle.unmount()
    expect(cancel).not.toHaveBeenCalled()
    active.unmount()
    expect(cancel).toHaveBeenCalledOnce()
  })

  it('다른 버튼이 재생을 넘겨받은 뒤 이전 버튼을 제거해도 새 음성을 취소하지 않음', async () => {
    const { cancel, speak } = mockSpeech()
    const first = render(KrdsTts, { props: { text: '하나', label: '첫째' } })
    render(KrdsTts, { props: { text: '둘', label: '둘째' } })
    const button = screen.getByRole('button', { name: '첫째' })
    await userEvent.click(button)
    speak.mock.calls[0][0].dispatchEvent(new Event('start'))
    await userEvent.click(screen.getByRole('button', { name: '둘째' }))
    expect(button).not.toHaveClass('pause')
    expect(cancel).toHaveBeenCalledOnce()
    first.unmount()
    expect(cancel).toHaveBeenCalledOnce()
    speak.mock.calls[1][0].dispatchEvent(new Event('end'))
  })

  it('음성 시작 전 다시 누르면 대기 중인 요청을 취소하고 늦은 시작 이벤트를 무시함', async () => {
    const { cancel, speak } = mockSpeech()
    render(KrdsTts, { props: { text: '안내', label: '듣기' } })
    const button = screen.getByRole('button', { name: '듣기' })
    await userEvent.click(button)
    await userEvent.click(button)
    expect(speak).toHaveBeenCalledOnce()
    expect(cancel).toHaveBeenCalledOnce()
    speak.mock.calls[0][0].dispatchEvent(new Event('start'))
    await expectNoA11yViolations()
    expect(button).not.toHaveClass('pause')
  })

  it('아이콘만', async () => {
    render({
      template: `
        <div style="display: flex; gap: 1rem; align-items: center;">
          <KrdsTts text="볼륨 아이콘 타입입니다." icon="volume" aria-label="듣기" />
          <KrdsTts text="재생 아이콘 타입입니다." icon="play" aria-label="듣기" />
        </div>
      `
    })
    await expectNoA11yViolations()
  })

  it('크기', async () => {
    render({
      template: `
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div style="display: flex; gap: 1rem; align-items: center;">
            <KrdsTts text="xsmall 크기입니다." label="듣기" size="xsmall" />
            <KrdsTts text="small 크기입니다." label="듣기" size="small" />
            <KrdsTts text="medium 크기입니다." label="듣기" size="medium" />
          </div>
          <div style="display: flex; gap: 1rem; align-items: center;">
            <KrdsTts text="xsmall 크기입니다." size="xsmall" aria-label="듣기" />
            <KrdsTts text="small 크기입니다." size="small" aria-label="듣기" />
            <KrdsTts text="medium 크기입니다." size="medium" aria-label="듣기" />
          </div>
        </div>
      `
    })
    await expectNoA11yViolations()
  })

  it('아이콘 타입', async () => {
    render({
      template: `
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div style="display: flex; gap: 1rem; align-items: center;">
            <KrdsTts text="볼륨 아이콘 타입입니다." label="듣기" icon="volume" />
            <KrdsTts text="재생 아이콘 타입입니다." label="듣기" icon="play" />
          </div>
        </div>
      `
    })
    await expectNoA11yViolations()
  })

  it('비활성화', async () => {
    render({
      template: `
        <div style="display: flex; gap: 1rem; align-items: center;">
          <KrdsTts text="비활성화 상태입니다." label="듣기" disabled />
          <KrdsTts text="비활성화 상태입니다." aria-label="듣기" disabled />
          <KrdsTts text="비활성화 상태입니다." label="듣기" icon="play" disabled />
        </div>
      `
    })
    await expectNoA11yViolations()
  })

  it('고대비 모드에서 레이블이 배경과 구분됨', async () => {
    document.documentElement.setAttribute('data-krds-mode', 'high-contrast')
    try {
      render({ template: `<KrdsTts text="고대비" label="듣기" /><KrdsTts text="고대비" label="듣기" icon="play" />` })
      await expectNoA11yViolations()
    } finally {
      document.documentElement.setAttribute('data-krds-mode', 'light')
    }
  })
})
