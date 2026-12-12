// pnpm exec playwright install chromium 후 pnpm docs:build로 생성한다.
// 렌더링에 문서에 포함된 서체만 사용하므로 시스템 글꼴과 외부 요청에 의존하지 않는다.
import assert from 'node:assert/strict'
import { globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { chromium } from 'playwright'

const docs = resolve(import.meta.dirname, '../docs/.vitepress')
const dist = resolve(docs, 'dist')
const files = globSync('{guide,components}/*.html', { cwd: dist }).filter(file => !file.endsWith('/index.html'))
assert(files.length, '먼저 문서를 빌드하세요.')
const font = readFileSync(resolve(docs, 'theme/subsets/KRDSDocs-Bold.woff2')).toString('base64')
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.evaluate(async font => {
    const face = new FontFace('KRDSDocs', `url(data:font/woff2;base64,${font})`)
    document.fonts.add(await face.load())
  }, font)
  for (const file of files) {
    const html = readFileSync(resolve(dist, file), 'utf8')
    const schema = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)
    const graph = JSON.parse(schema[1])['@graph']
    const article = graph.find(item => item['@type'] === 'TechArticle')
    const site = graph.find(item => item['@type'] === 'WebSite')
    const pkg = graph.find(item => item['@type'] === 'SoftwareSourceCode')
    const output = resolve(dist, 'og', file.replace(/\.html$/, '.png'))
    const title = article.headline.split(' | ')[0]
    const color = { vue: '#006b58', react: '#1457c8', angular: '#b12b52' }[pkg.name.split('/')[1]]
    assert(color && title, file)
    const data = await page.evaluate(draw, {
      title,
      color,
      site: site.name,
      host: new URL(site.url).host,
      pkg: pkg.name,
      component: file.startsWith('components/')
    })
    mkdirSync(dirname(output), { recursive: true })
    writeFileSync(output, Buffer.from(data.split(',')[1], 'base64'))
  }
  process.stdout.write(`공유 이미지 ${files.length}개 생성\n`)
} finally {
  await browser.close()
}

function draw({ title, color, site, host, pkg, component }) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 630
  const ctx = canvas.getContext('2d')
  function box(x, y, w, h, r, fill) {
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, r)
    ctx.fill()
  }
  function label(value, x, y, size, fill, width) {
    ctx.font = `${size}px KRDSDocs`
    while (ctx.measureText(value).width > width && size > 32) ctx.font = `${--size}px KRDSDocs`
    if (ctx.measureText(value).width > width) throw new Error(value)
    ctx.fillStyle = fill
    ctx.fillText(value, x, y)
  }
  const ink = '#152841'
  box(0, 0, 1200, 630, 0, '#f2f5fa')
  box(48, 48, 1104, 534, 30, '#ffffff')
  box(106, 108, 12, 38, 6, color)
  label(site, 134, 141, 40, ink, 620)
  const parts = component && title.match(/^(.*?)\s+([A-Za-z].*)$/)
  label(parts ? parts[1] : title, 102, 313, 86, ink, 684)
  label(parts ? parts[2] : '개발 가이드', 106, 387, 44, color, 674)
  // 모듈형 화면 구성 요소를 나타내는 도형.
  box(848, 166, 230, 256, 28, color + '12')
  box(881, 202, 164, 34, 10, color)
  box(881, 254, 42, 42, 10, color + '60')
  box(938, 261, 105, 11, 5, color + 'ac')
  box(938, 280, 70, 10, 5, color + '55')
  box(881, 329, 164, 10, 5, color + '40')
  box(881, 329, 105, 10, 5, color)
  box(970, 318, 32, 32, 16, color)
  box(981, 329, 10, 10, 5, '#ffffff')
  box(881, 372, 80, 11, 5, color + '60')
  box(106, 469, 988, 2, 0, '#e2e8ef')
  label(pkg, 106, 531, 30, ink, 500)
  ctx.textAlign = 'right'
  label(host, 1094, 531, 28, '#53647a', 470)
  return canvas.toDataURL('image/png')
}
