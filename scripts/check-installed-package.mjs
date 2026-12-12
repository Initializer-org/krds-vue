// 독립 Vite 예제에 설치한 패키지로 문서 예제를 한 화면에 렌더링한다.
import assert from 'node:assert/strict'
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import plugin from '@vitejs/plugin-vue'
import { chromium } from 'playwright'
import { build } from 'vite'

const root = resolve('examples/vite')
assert(existsSync(resolve(root, 'node_modules/@krds.ui/vue/package.json')), '먼저 예제에 패키지를 설치하세요.')
const doc = readFileSync('docs/components/date-input.md', 'utf8')
const demos = Array.from(doc.matchAll(/^<<< \.\/(demos\/\S+)/gm), ([, file]) => file)
assert(demos.length > 1)
const dir = mkdtempSync(resolve(root, '.installed-'))
let browser
try {
  const imports = demos.map((file, i) => {
    copyFileSync(resolve('docs/components', file), resolve(dir, basename(file)))
    return `import Demo${i} from './${basename(file)}'`
  })
  const entry = resolve(dir, 'main.ts')
  writeFileSync(
    entry,
    `${imports.join('\n')}
      import { createApp, h } from 'vue'
      createApp({ render: () => h('main', [${demos.map((_, i) => `h(Demo${i})`).join(',')}]) }).mount('#root')`
  )
  const output = await build({
    root,
    configFile: false,
    plugins: [plugin()],
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': '"production"' },
    build: { write: false, lib: { entry, formats: ['iife'], name: 'InstalledDemos' } }
  })
  const bundle = (Array.isArray(output) ? output[0] : output).output.find(item => item.type === 'chunk' && item.isEntry)
  assert(bundle)
  browser = await chromium.launch()
  const page = await browser.newPage()
  await page.setContent('<div id="root"></div>')
  await page.addScriptTag({ content: bundle.code })
  await page.locator('main').waitFor({ state: 'attached' })
  assert.equal(await page.locator('.calendar-tbl').count(), 7, '날짜 입력 예제의 달력이 모두 렌더링되어야 합니다.')
  const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id).filter(Boolean))
  assert.equal(new Set(ids).size, ids.length, '설치한 패키지에서 중복 ID가 발생했습니다.')
  process.stdout.write(`설치본 예제 ${demos.length}개 동시 실행 통과\n`)
} finally {
  await browser?.close()
  rmSync(dir, { recursive: true, force: true })
}
