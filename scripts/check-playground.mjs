// pnpm docs:build 후 node scripts/check-playground.mjs 로 Vue 플레이그라운드를 검사한다.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright'

const port = Number(process.env.DOCS_TEST_PORT ?? 4388)
const origin = `http://127.0.0.1:${port}`
const require = createRequire(import.meta.url)
const browser = await chromium.launch()
const server = spawn(
  process.execPath,
  ['node_modules/vitepress/bin/vitepress.js', 'preview', 'docs', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
  { stdio: 'inherit' }
)
try {
  for (let tries = 0; ; tries++) {
    if (server.exitCode !== null || tries > 100) throw new Error('문서 미리보기를 시작할 수 없습니다.')
    if (
      await fetch(origin).then(
        r => r.ok,
        () => false
      )
    )
      break
    await delay(100)
  }
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } })
  const errors = []
  page.setDefaultTimeout(6000)
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto(origin + '/playground', { waitUntil: 'networkidle' })
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  async function checkAccessibility(label) {
    const problems = await page.evaluate(async () => {
      await Promise.allSettled(
        document
          .getAnimations()
          .filter(a => a.effect?.getTiming().iterations !== Infinity)
          .map(a => a.finished)
      )
      return (await window.axe.run(document.body)).violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => [n.target, n.failureSummary])])
    })
    if (problems.length) errors.push([label, problems])
  }
  await checkAccessibility('첫 화면')
  for (const width of [1920, 1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1080 })
    const layout = await page.evaluate(() => ({
      menuRight: document.querySelector('.krds-side-navigation').getBoundingClientRect().right,
      contentLeft: document.querySelector('.contents').getBoundingClientRect().left,
      menuDisplay: getComputedStyle(document.querySelector('.krds-side-navigation')).display,
      brandWidth: document.querySelector('.pg-brand span').getBoundingClientRect().width,
      pageWidth: document.documentElement.scrollWidth
    }))
    assert.ok(layout.brandWidth > 50, `${width}px: 로고 이름이 숨겨짐`)
    if (width >= 1024) assert.ok(layout.menuRight <= layout.contentLeft, `${width}px: LNB가 본문을 침범함`)
    else assert.equal(layout.menuDisplay, 'none')
    assert.ok(layout.pageWidth <= width, `${width}px: 페이지 가로 넘침`)
    const tableFits = await page
      .locator('.pg-table')
      .evaluate(
        wrapper =>
          wrapper.querySelector('table').clientWidth <= wrapper.clientWidth &&
          [...wrapper.querySelectorAll('tbody td')].every(cell => cell.scrollWidth <= cell.clientWidth)
      )
    assert.ok(tableFits, `${width}px: 민원 내역 표 또는 셀 가로 넘침`)
    const cards = await page.locator('.pg-services .structured-item').evaluateAll(items =>
      items.map(item => {
        const box = item.getBoundingClientRect()
        const text = item.querySelector('.c-text')
        const lines = item.querySelectorAll('.c-tit .span, .c-txt')
        const readable =
          lines.length === 2 &&
          text.clientWidth > box.width / 2 &&
          [...lines].every(line => line.scrollHeight <= line.clientHeight + 1 && line.scrollWidth <= line.clientWidth + 1)
        return { top: box.top, readable }
      })
    )
    assert.equal(cards.length, 2)
    assert.ok(
      cards.every(card => card.readable),
      `${width}px: 서비스 카드 글자가 잘림`
    )
    assert.equal(cards[0].top === cards[1].top, width >= 768, `${width}px: 서비스 카드 열 수 오류`)
    assert.ok(
      await page.locator('.pg-footer-logo').evaluate(el => el.clientWidth > 50 && el.scrollWidth <= el.clientWidth),
      `${width}px: 푸터 로고 잘림`
    )
  }
  const button = name => page.getByRole('button', { name, exact: true })
  await page.setViewportSize({ width: 1920, height: 1080 })
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
  await button('본문 처음으로').click()
  await page.waitForFunction(() => window.scrollY === 0 && document.activeElement?.id === 'container')
  await page.setViewportSize({ width: 1200, height: 900 })

  const header = page.getByRole('banner')
  const link = (area, name) => area.getByRole('link', { name, exact: true })
  const npmUrl = 'https://www.npmjs.com/package/@krds.ui/vue'
  assert.equal(await link(header, '시작하기').getAttribute('href'), '/guide/getting-started')
  assert.equal(await link(header, 'npm 패키지').getAttribute('href'), npmUrl)
  await button('컴포넌트').click()
  await button('탐색').click()
  await link(header, '페이지네이션 Pagination').waitFor({ state: 'visible' })
  await page.keyboard.press('Escape')

  await button('컴포넌트 찾기').click()
  const search = page.getByRole('searchbox', { name: '컴포넌트 이름 또는 분류' })
  await page.locator('#pg-search input:focus').waitFor()
  const hrefs = await page.locator('#pg-search li a').evaluateAll(links => links.map(link => link.pathname))
  assert.ok(hrefs.length > 0 && new Set(hrefs).size === hrefs.length)
  for (const href of hrefs) assert.ok(existsSync('docs/.vitepress/dist' + href + '.html'), href)
  for (const term of ['파일업로드', 'FileUpload', '입력']) {
    await search.fill(term)
    await page.locator('#pg-search a[href="/components/file-upload"]').waitFor()
  }
  await checkAccessibility('검색')
  await search.fill('결과없는검색어')
  await page.getByText(/검색 결과가 없습니다/).waitFor()
  await page.keyboard.press('Escape')
  await page.locator('.btn-navi.sch:focus').waitFor()

  await button('안내 언어 한국어').press('ArrowDown')
  await header.locator('a[lang="ko"]:focus').waitFor()
  await page.keyboard.press('ArrowDown')
  await header.locator('a[lang="en"]:focus').waitFor()
  await page.keyboard.press('Enter')
  await page.getByRole('heading', { name: 'Component playground' }).waitFor()
  await button('안내 언어 English').click()
  await link(header, '한국어').click()
  await button('다음 안내').click()
  await page.getByRole('heading', { name: '처리 상태 확인' }).waitFor()

  const calendar = page.locator('.pg-stack .calendar-conts')
  const date = calendar.locator('input')
  const trigger = calendar.locator('.form-btn-datepicker')
  const day = calendar.locator('td[data-date$=".15"] button')
  assert.equal(await calendar.locator('button:not([type="button"])').count(), 0)
  await trigger.click()
  await calendar.locator('.calendar-wrap:focus').waitFor()
  await button('확인').click()
  assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
  assert.equal(await button('확인').evaluate(el => el === document.activeElement), true)
  await day.click()
  assert.equal(await date.inputValue(), '')
  await button('취소').click()
  await calendar.locator('.form-btn-datepicker:focus').waitFor()
  assert.equal(await date.inputValue(), '')
  await trigger.click()
  assert.equal(await day.getAttribute('aria-pressed'), 'false')
  await button('오늘').click()
  assert.equal(await date.inputValue(), '')
  await button('확인').click()
  await calendar.locator('.form-btn-datepicker:focus').waitFor()
  assert.match(await date.inputValue(), /^\d{4}\.\d{2}\.\d{2}$/)
  const saved = await date.inputValue()
  await trigger.click()
  await day.click()
  await calendar.locator('td[data-date$=".17"] button').click()
  assert.equal(await calendar.locator('td.period').count(), 3)
  assert.equal(await date.inputValue(), saved)
  await button('확인').click()
  await calendar.locator('.form-btn-datepicker:focus').waitFor()
  const month = saved.slice(0, 8)
  const period = month + '15 ~ ' + month + '17'
  assert.equal(await date.inputValue(), period)
  await trigger.click()
  await button('오늘').click()
  await button('취소').click()
  await calendar.locator('.form-btn-datepicker:focus').waitFor()
  assert.equal(await date.inputValue(), period)
  assert.equal(await page.locator('.pg-stack .form-hint-invalid').count(), 0)
  await button('초기화').click()
  await trigger.click()
  await calendar.locator('.calendar-wrap:focus').waitFor()
  assert.equal(await date.inputValue(), '')
  assert.equal(await calendar.locator('.btn-set-date[aria-pressed="true"]').count(), 0)
  await page.keyboard.press('Escape')
  await calendar.locator('.form-btn-datepicker:focus').waitFor()

  await button('예시 신청하기').click()
  await page.waitForFunction(() => document.activeElement?.id === 'pg-name')
  await page.getByText('이름을 입력해 주세요.', { exact: true }).waitFor({ state: 'visible' })
  for (const id of ['pg-name', 'pg-type', 'pg-agree']) {
    const control = page.locator('#' + id)
    assert.equal(await control.getAttribute('aria-invalid'), 'true')
    assert.equal(await control.getAttribute('aria-describedby'), id + '-error')
    await page.locator('#' + id + '-error').waitFor()
  }
  await checkAccessibility('필수 항목 누락')
  await page.getByRole('textbox', { name: '이름 (필수)', exact: true }).fill('체험 사용자')
  await page.getByRole('combobox', { name: '신청 유형 (필수)', exact: true }).selectOption('certificate')
  await page.getByText('개인정보 수집·이용 동의 (필수)', { exact: true }).click()
  const files = page.locator('#pg-files')
  await files.locator('input[type="file"]').setInputFiles([
    { name: 'invalid.txt', mimeType: 'text/plain', buffer: Buffer.from('test') },
    { name: 'sample.pdf', mimeType: 'application/pdf', buffer: Buffer.from('test') }
  ])
  await button('예시 신청하기').click()
  await page.locator('#pg-files:focus[aria-describedby="pg-file-error"]').waitFor()
  await checkAccessibility('신청서 오류')
  await files.locator('.is-error button').click()
  await page.locator('#pg-file-error').waitFor({ state: 'hidden' })
  await button('예시 신청하기').click()
  const dialog = page.getByRole('dialog')
  await dialog.waitFor({ state: 'visible' })
  assert.match(await dialog.innerText(), /체험 사용자님의 입력을 확인했습니다. 첨부 파일은 1개입니다/)
  await dialog.getByRole('button', { name: '닫기', exact: true }).first().click()
  await dialog.waitFor({ state: 'hidden' })
  await page.getByRole('button', { name: '초기화', exact: true }).click()
  await page.waitForFunction(() => document.querySelector('#pg-name').value === '')
  assert.equal(await page.locator('#pg-agree').isChecked(), false)
  assert.equal(await files.locator('.upload-list li').count(), 0)

  await page.getByRole('menuitem', { name: '피드백' }).click()
  await page.locator('.krds-side-navigation [href="#pg-feedback"][aria-current="location"]').waitFor()
  await button('다음 단계').click()
  await page.getByText('현재 단계: 2 / 4', { exact: true }).waitFor({ state: 'visible' })
  await button('청년 삭제').click()
  await button('되돌리기').click()
  await button('청년 삭제').waitFor()
  await button('복지 삭제').click()
  await button('청년 삭제').click()
  await button('서울특별시 삭제').click()
  await page.locator('#pg-undo:focus').waitFor()
  await button('전체 복원').click()
  await button('서울특별시 삭제').waitFor()
  await button('처리 결과 불러오기').click()
  await page.locator('.pg-spinner').waitFor()
  await page.getByText(/예시 민원 6건을 확인했습니다/).waitFor()

  await button('신청서 도움말').click()
  await page.locator('#pg-help-panel .fold:focus').waitFor()
  await checkAccessibility('신청서 도움말')
  await page.keyboard.press('Escape')
  await page.locator('[aria-controls="pg-help-panel"]:focus').waitFor()
  await button('따라하기 시작').click()
  await checkAccessibility('따라하기')
  await button('다음으로').click()
  await button('다음으로').click()
  await button('신청서 작성하기').click()
  await page.locator('#pg-name:focus').waitFor()
  await button('어떤 패키지를 설치하나요?').click()
  await page.getByText('npm install @krds.ui/vue', { exact: true }).waitFor()
  await page.getByRole('tab', { name: '이용 절차' }).click()
  await page.getByText('입력 오류를 확인하고 수정합니다.', { exact: false }).waitFor()
  await page.getByRole('tab', { name: '서비스 개요' }).click()
  await page.locator('.pg-services a[href="#pg-navigation"]').waitFor()
  await button('체험을 마친 뒤에는').click()
  await page.getByText(/신청서의 초기화 버튼을/).waitFor()
  await page.getByRole('link', { name: '2', exact: true }).click()
  await page.getByText('여권 재발급', { exact: true }).waitFor({ state: 'visible' })
  assert.equal(await page.getByText('주민등록표 등본 발급', { exact: true }).count(), 0)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await checkAccessibility('모바일')
  await button('전체메뉴').click()
  assert.equal(await link(header, 'npm 패키지').getAttribute('href'), npmUrl)
  assert.equal(await link(header, '설치와 사용법').getAttribute('href'), '/guide/getting-started')
  const masthead = header.getByRole('link', { name: /공식 배너/ })
  await masthead.waitFor({ state: 'hidden' })
  await link(header, '아이덴티티').click()
  await masthead.waitFor({ state: 'visible' })
  assert.equal(await masthead.getAttribute('href'), '/components/masthead')
  await checkAccessibility('모바일 전체메뉴')
  await button('전체메뉴 닫기').click()
  await page.waitForFunction(() => document.querySelector('[aria-controls="mobile-nav"]').getAttribute('aria-expanded') === 'false')
  await page.setViewportSize({ width: 320, height: 720 })
  await button('화면크기').click()
  await button('가장 크게').click()
  await page.waitForFunction(() => Number(getComputedStyle(document.body).zoom) === 1.5)
  const brand = await page.locator('.pg-brand span').boundingBox()
  const icon = await button('컴포넌트 찾기').boundingBox()
  assert.ok(brand.x + brand.width <= icon.x, '150% 확대 시 로고와 검색 버튼이 겹침')
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '150% 확대 시 페이지 가로 넘침')
  await button('화면크기').click()
  await header.getByRole('button', { name: '초기화' }).click()

  assert.deepEqual(errors, [])
  process.stdout.write('Vue 플레이그라운드 동작 및 접근성 검사 통과\n')
} finally {
  await browser.close()
  server.kill()
}
