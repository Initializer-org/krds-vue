/** 빌드한 문서에서 모바일 너비와 질문 공유 링크를 실제 Chromium으로 검사한다. */
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { serve } from 'vitepress'

const dist = 'docs/.vitepress/dist'
const files = globSync('{components,guide}/*.html', { cwd: dist }).sort()
assert(files.length, '문서를 먼저 빌드하세요.')
const server = await serve({ root: 'docs', port: 0 })
const origin = `http://localhost:${server.server.address().port}`
const failures = []
let browser
try {
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  page.setDefaultTimeout(10_000)
  page.on('pageerror', error => failures.push(`${page.url()} ${error.message}`))
  await page.goto(origin)
  assert.equal(await page.locator('main h1').count(), 1, '홈 본문 영역 오류')
  const playground = `${origin}/playground`
  const initial = await browser.newPage({ javaScriptEnabled: false, viewport: page.viewportSize() })
  await initial.goto(playground)
  const title = (await initial.locator('h1').innerText()).trim()
  await initial.close()
  await page.goto(playground, { waitUntil: 'networkidle' })
  assert.equal((await page.locator('h1').innerText()).trim(), title, '플레이그라운드 제목이 렌더링 후 바뀜')
  for (const file of files) {
    const slug = file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')
    const anchor = readFileSync(`${dist}/${file}`, 'utf8').includes('id="implementation"')
    // 가로 스크롤이 재현됐던 페이지는 해시 없는 첫 화면도 확인한다.
    const direct = ['components/table', 'components/checkbox', 'components/radio'].includes(slug)
    const url = `${origin}/${slug}${anchor ? '#implementation' : ''}`
    try {
      if (direct) {
        await page.goto(`${origin}/${slug}`, { waitUntil: 'networkidle' })
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), '첫 화면에 가로 스크롤 발생')
        await page.goto('about:blank')
      }
      const response = await page.goto(url)
      assert(response?.ok(), '페이지 로드 실패')

      await page.evaluate(async () => {
        await document.fonts.ready
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      })
      const { width, viewport } = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }))
      assert(width <= viewport, `가로 스크롤 발생 (${width}px)`)
      if (['components/button', 'components/input', 'components/side-navigation'].includes(slug)) {
        const fonts = await page.evaluate(() => [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family))
        assert(
          fonts.some(name => name.includes('KRDS Docs')),
          '문서 전용 글꼴 로드 실패'
        )
        assert(!fonts.some(name => name.includes('Pretendard GOV')), '기본 예제에서 원본 글꼴을 중복으로 불러옴')
      }
      if (anchor) {
        // 제목의 ID만 확인하면 예제 삽입 뒤 답변이 화면 아래로 밀리는 문제를 잡을 수 없다.
        await page.waitForFunction(
          () => {
            const heading = document.getElementById('implementation')
            const answer = heading?.nextElementSibling?.getBoundingClientRect()
            return heading && heading.getBoundingClientRect().top >= 0 && answer && answer.top >= 0 && answer.top < window.innerHeight
          },
          null,
          { timeout: 3000 }
        )
      }
      if (slug === 'components/carousel' || slug === 'components/button') {
        await page.locator('.framework-switch-button:visible').click()
        const target = page.locator('.framework-switch-menu:visible a[href^="https://react.krds.initializer.org/"]')
        const missing = slug === 'components/carousel'
        assert.equal(await target.getAttribute('href'), 'https://react.krds.initializer.org/components/' + (missing ? '' : 'button'))
        assert.equal((await target.innerText()).includes('미지원'), missing)
        await page.keyboard.press('Escape')
      }
    } catch (error) {
      failures.push(`${url} ${error.message}`)
    }
  }

  // 새 파일이 실패해도 앞서 전송한 파일의 완료 상태가 유지되어야 한다.
  await page.goto(`${origin}/components/file-upload#implementation`)
  const transfer = page.locator('main .demo').last()
  const choose = name =>
    transfer.locator('input[type="file"]').setInputFiles({ name, mimeType: 'application/pdf', buffer: Buffer.from('demo') })
  await page.waitForFunction(() => document.querySelector('.doc-tabs[data-enhanced]'))
  await choose('first.pdf')
  await transfer.getByText('전송 완료 1개').waitFor()
  await transfer.getByText('모의 전송 실패 재현', { exact: true }).click()
  await choose('second.pdf')
  await transfer.getByText('모의 전송에 실패했습니다.', { exact: false }).waitFor()
  assert(await transfer.getByText('전송 완료 1개').isVisible())

  await page.goto(`${origin}/components/pagination#implementation`)
  const lookup = page.locator('main .demo').last()
  await lookup.getByText('1페이지 · 전입신고, 주민등록등본 발급').waitFor()
  await lookup.locator('.page-link').filter({ hasText: '2' }).click()
  await lookup.getByText('2페이지 · 여권 재발급, 지방세 납세증명').waitFor()

  assert.equal(failures.length, 0, failures.join('\n'))
  process.stdout.write(`모바일 문서 ${files.length}개 검사 통과\n`)
} finally {
  await browser?.close()
  server.server.close()
}
