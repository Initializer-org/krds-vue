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
  await checkSearch(browser)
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
      if (slug === 'components/range-slider') {
        const slider = page.getByRole('slider', { name: '음량' })
        assert.equal(await slider.inputValue(), '50')
        await slider.press('ArrowRight')
        assert.equal(await slider.inputValue(), '60')
        assert.equal(await slider.getAttribute('aria-valuetext'), '60%')
      }
      if (slug === 'components/media') {
        const video = page.locator('.demo video')
        const track = video.locator('track[kind="captions"]')
        const captions = await page.request.get(new URL(await track.getAttribute('src'), origin).href)
        assert(captions.ok())
        assert.match(await captions.text(), /^WEBVTT\s+00:00\.500 --> 00:02\.500\s+\[알림음\]/)
        await page
          .locator('.demo')
          .first()
          .getByRole('button', { name: /원고 보기/ })
          .click()
        await page.locator('.demo').first().getByText('[알림음] 왼쪽 칸이 파란색으로 채워집니다.').waitFor()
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

// 같은 문서의 개요가 검색돼도 속성 검색은 실제 행으로 이동해야 한다.
async function checkSearch(browser) {
  const search = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  search.setDefaultTimeout(8000)
  search.on('pageerror', error => failures.push(error.message))
  // 테스트 중 사용자의 클립보드를 덮어쓰지 않는다.
  await search.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async value => {
          document.body.dataset.copied = value
        }
      }
    })
  })
  await search.goto(origin, { waitUntil: 'networkidle' })
  await search.locator('.VPNavBarSearchButton:visible').click()
  const input = search.locator('#localsearch-input')
  const first = search.locator('.VPLocalSearchBox .result').first()
  const cases = {
    maxFileSize: 'file-upload#api-krds-file-upload-prop-max-file-size',
    eventDates: 'date-input#api-krds-date-input-prop-event-dates',
    dropPosition: 'language-switcher#api-krds-language-switcher-prop-drop-position',
    pageRange: 'pagination#api-krds-pagination-prop-page-range',
    initialYear: 'date-input#api-krds-date-input-prop-initial-year',
    dragAndDrop: 'file-upload#api-krds-file-upload-prop-drag-and-drop',
    bottomSheet: 'modal#api-krds-modal-prop-bottom-sheet',
    '날짜 입력': 'date-input#',
    날짜입력: 'date-input#',
    '파일 업로드': 'file-upload#',
    파일업로드: 'file-upload#',
    테이블: 'table#',
    페이징: 'pagination#',
    페이지네이션: 'pagination#',
    DatePicker: 'date-input#',
    달력: 'date-input#',
    'vue slider': 'range-slider#',
    'vuejs range slider': 'range-slider#',
    '동영상 자막': 'media#',
    WebVTT: 'media#',
    'vue range slider': 'range-slider#',
    'range slider vue': 'range-slider#',
    'cell-name': 'table#api-table-field-cell-name',
    modalId: 'modal#api-krds-modal-prop-modal-id'
  }
  for (const [query, target] of Object.entries(cases)) {
    await input.fill('')
    await first.waitFor({ state: 'detached' })
    await input.fill(query)
    await first.waitFor()
    const href = await first.getAttribute('href')
    const expected = '/components/' + target
    assert(target.endsWith('#') ? href.startsWith(expected) : href === expected, `${query} 검색 결과 오류: ${href}`)
  }
  const [slug, id] = cases.modalId.split('#')
  await first.click()
  const row = search.locator('#' + id)
  await row.waitFor()
  await search.waitForFunction(id => {
    const rect = document.getElementById(id)?.getBoundingClientRect()
    return rect && rect.top >= 60 && rect.top < window.innerHeight
  }, id)
  assert.equal(await search.locator('.doc-markdown').getAttribute('href'), `/ai/components/${slug}.md`)
  assert((await search.locator('meta[property="og:image"]').getAttribute('content')).endsWith(`/og/components/${slug}.png`))
  await row.locator('.api-link').click()
  const copied = `${origin}/components/${slug}?tab=api#${id}`
  assert.equal(await search.locator('body').getAttribute('data-copied'), copied)
  await row.getByText('복사됨').waitFor()
  await search.setViewportSize({ width: 390, height: 844 })
  await search.goto('about:blank')
  await search.goto(copied)
  await search.locator('.doc-tabs[data-enhanced]').waitFor()
  await row.waitFor()
  assert.equal(await search.locator('#doc-tab-api').getAttribute('aria-selected'), 'true')
  assert(await search.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'API 화면 가로 스크롤')
  await search.locator('#doc-tab-overview').click()
  await row.waitFor({ state: 'hidden' })
  assert(!new URL(search.url()).hash, '개요 전환 시 선택된 API 주소가 남음')
  process.stdout.write(`문서 검색 ${Object.keys(cases).length}개와 API 주소 복사·이동 통과\n`)
  await search.close()
}
