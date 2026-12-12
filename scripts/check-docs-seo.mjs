/** 빌드된 HTML과 sitemap을 검사한다. 사용: pnpm docs:build && pnpm docs:seo */
import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { parseFragment } from 'parse5'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'docs/.vitepress/dist')
const packagePath = existsSync(resolve(root, 'projects/krds-angular/package.json')) ? 'projects/krds-angular/package.json' : 'package.json'
const pkg = JSON.parse(readFileSync(resolve(root, packagePath), 'utf8'))
const siteUrl = `https://${readFileSync(resolve(root, 'docs/public/CNAME'), 'utf8').trim()}`
const read = path => readFileSync(resolve(dist, path), 'utf8')
const decode = text =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(x[\da-f]+|\d+);/gi, (_, value) =>
      String.fromCodePoint(Number.parseInt(value.replace(/^x/i, ''), /^x/i.test(value) ? 16 : 10))
    )
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decode(value)]))
const elements = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, 'g'))].map(match => attrs(match[0]))
const pageUrl = file => `${siteUrl}/${file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`
const files = globSync('**/*.html', { cwd: dist }).sort()
assert(files.length > 0, '문서를 먼저 빌드하세요.')
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => decode(match[1]))
assert.equal(new Set(sitemap).size, sitemap.length, 'sitemap URL 중복')
const robots = read('robots.txt')
assert(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`), 'robots sitemap 누락')
assert(!/^Disallow:\s*\/\s*$/m.test(robots), '문서 크롤링 차단')
assert(!/^Disallow:\s*\/frame\//m.test(robots), 'frame noindex를 읽을 수 있도록 크롤링 허용 필요')

const titles = new Set()
const descriptions = new Set()
const modified = new Map(
  [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(([, url, time]) => [decode(url), time])
)
const searchIndex = globSync('assets/**/@localSearchIndex*.js', { cwd: dist }).map(read).join('\n')
assert(searchIndex, '문서 검색 색인 누락')
const aiIndex = read('llms.txt')
const aiFull = read('llms-full.txt')

// 통합 문서에는 원래 문서의 디렉터리가 없다. 코드 예제를 제외하고 실제 출력 링크를 검사한다.
const rules = read('ai/guidelines.md')
assert(rules.includes(`${pkg.name}@${pkg.version}`), 'AI 지침 패키지 버전 오류')
assert(read('ai/krds-vue.mdc').endsWith(rules), 'Cursor 지침 본문 불일치')
for (const doc of [aiIndex, aiFull, rules]) {
  const prose = doc.replace(/^```.*?\n```$/gms, '').replace(/`[^`\n]*`/g, '')
  for (const [, markdown, htmlLink] of prose.matchAll(/\]\(([^)\s]+)\)|href="([^"]+)"/g)) {
    const href = markdown ?? htmlLink
    assert(/^https?:\/\//.test(href), `AI 문서 절대 주소 누락: ${href}`)
    const target = new URL(href)
    if (target.origin !== siteUrl) continue
    const path = decodeURIComponent(target.pathname).slice(1)
    const file = path.endsWith('/') || !path ? `${path}index.html` : /\.\w+$/.test(path) ? path : `${path}.html`
    assert(existsSync(resolve(dist, file)), `AI 링크 대상 누락: ${href}`)
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1))
      const html = read(file)
      assert(html.includes(`id="${id}"`) || html.includes(`id="${id.normalize('NFKD')}"`), `AI 앵커 누락: ${href}`)
    }
    if (target.searchParams.get('tab') === 'api') assert(read(file).includes('id="doc-panel-api"'), `API 탭 누락: ${href}`)
  }
}

// 코드 예제의 &lt;...&gt;는 텍스트로 보존하고 실제 태그와 주석은 비교에서 제외한다.
function textContent(node) {
  if (node.nodeName === '#text') return node.value
  if (node.nodeName === 'script' || node.nodeName === 'style') return ''
  return node.childNodes?.map(textContent).join('') ?? ''
}
const plain = html => textContent(parseFragment(html)).replace(/[\s\u200b]+/g, '')
function checkAnswers(html, url) {
  const article = aiFull.split(`원문: ${url}\n`)[1]?.split('\n\n---\n\n')[0]
  assert(article, `${url} AI 본문 누락`)
  for (const id of ['usage-tip', 'implementation']) {
    const link = `](${url}#${id})`
    assert(aiIndex.includes(link) && article.includes(link), `${url}#${id} 직접 링크 누락`)
    const section = html.split(`<h2 id="${id}"`)[1]
    const heading = section?.split('</h2>')[0]
    const question = heading?.slice(heading.indexOf('>') + 1).split('<a ')[0]
    const answer = section?.match(/<\/h2><p>(.*?)<\/p>/s)?.[1]
    const part = article.split(`{#${id}}`)
    assert(question && answer && part.length === 2, `${url}#${id} 질문 또는 답변 누락`)
    assert.equal(
      plain(question),
      part[0].trimEnd().split('\n').at(-1).replace(/^## /, '').replace(/[`\s]/g, ''),
      `${url}#${id} 질문 불일치`
    )
    const paragraph = part[1].trimStart().split('\n\n')[0]
    const text = paragraph.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*\s]/g, '')
    assert.equal(plain(answer), text, `${url}#${id} 답변 불일치`)
  }
  const api = html.includes('id="doc-panel-api"')
  for (const doc of [aiIndex, article]) assert.equal(doc.includes(`](${url}?tab=api)`), api, `${url} API 안내 불일치`)
}

const contentLinks = new Map()
const indexed = []
for (const file of files) {
  const html = read(file)
  const meta = elements(html, 'meta')
  const canonical = elements(html, 'link').filter(item => item.rel === 'canonical')
  const noindex = meta.some(item => item.name === 'robots' && item.content.includes('noindex'))
  const schema = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]))
  const url = pageUrl(file)
  if (file === '404.html' || file.startsWith('frame/')) {
    assert(noindex, `${file}: noindex 누락`)
    assert.equal(canonical.length, 0, `${file}: 검색 제외 페이지 canonical 제거 필요`)
    assert.equal(schema.length, 0, `${file}: 검색 제외 페이지 문서 schema 제거 필요`)
    assert(!sitemap.includes(url), `${file}: sitemap에서 제외 필요`)
    continue
  }

  indexed.push(url)
  const mainHtml = html.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1]
  assert(mainHtml, `${file}: 본문 영역 누락`)
  const links = elements(mainHtml, 'a')
    .filter(link => link.href && !link.href.startsWith('#'))
    .map(link => new URL(link.href, url))
    .filter(target => target.origin === siteUrl)
    .map(target => target.origin + target.pathname)
  contentLinks.set(url, links)
  assert(!noindex, `${file}: 문서가 noindex 상태`)
  assert.equal(canonical.length, 1, `${file}: canonical은 하나여야 함`)
  assert.equal(canonical[0].href, url, `${file}: canonical URL 불일치`)
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '')
  const descriptionsOnPage = meta.filter(item => item.name === 'description')
  assert.equal(descriptionsOnPage.length, 1, `${file}: description은 하나여야 함`)
  const description = descriptionsOnPage[0].content
  assert(title && !titles.has(title), `${file}: 제목 누락 또는 중복`)
  assert(description && !descriptions.has(description), `${file}: 설명 누락 또는 중복`)
  if (['guide/login.html', 'guide/data-lookup.html', 'guide/multi-step.html'].includes(file)) {
    assert(!description.includes('?') && /pending|done|StepIndicator/.test(description), `${file}: 설명에 구현 방법이 필요합니다`)
  }
  if (file.startsWith('guide/')) {
    assert.equal(title.split('KRDS Vue').length, 2, `${file}: 가이드 제목에 프로젝트 이름을 한 번만 표시하세요`)
  }
  titles.add(title)
  descriptions.add(description)
  assert(/<html[^>]+lang="ko-KR"/.test(html), `${file}: 문서 언어 누락`)
  assert.equal(elements(html, 'h1').length, 1, `${file}: 정적 HTML 제목 개수 오류`)
  if (file === 'index.html') assert.equal(elements(html, 'main').length, 1, '홈 본문 영역 누락')
  const card = /^(components|guide)\//.test(file) && !file.endsWith('/index.html')
  const imageFile = card ? 'og/' + file.replace(/\.html$/, '.png') : 'og-image.png'
  const image = `${siteUrl}/${imageFile}`
  const png = readFileSync(resolve(dist, imageFile))
  assert.equal(png.subarray(1, 4).toString(), 'PNG', imageFile)
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], imageFile)
  for (const [key, expected] of Object.entries({
    'og:url': url,
    'og:image': image,
    'twitter:image': image,
    ...(card && { 'og:image:alt': title, 'twitter:image:alt': title }),
    'og:title': title,
    'og:description': description,
    'twitter:title': title,
    'twitter:description': description
  })) {
    const matches = meta.filter(item => item.property === key || item.name === key)
    assert.equal(matches.length, 1, `${file}: ${key} 개수 오류`)
    assert.equal(matches[0].content, expected, `${file}: ${key} 불일치`)
  }
  assert.equal(schema.length, 1, `${file}: JSON-LD graph는 하나여야 함`)
  const graph = schema[0]['@graph']
  assert(Array.isArray(graph), `${file}: 페이지별 schema graph 누락`)
  const document = graph.find(node => node['@id'] === `${url}#document`)
  assert.equal(document?.dateModified, modified.get(url), `${file}: 사이트맵과 문서 수정일 불일치`)
  const article = graph.find(node => node['@type'] === 'TechArticle')
  if (article) assert.equal(article.dateModified, document.dateModified, `${file}: 본문 수정일 불일치`)
  assert.equal(document?.url, url, `${file}: 문서 schema URL 불일치`)
  assert.equal(document.image, image)
  if (article) assert.equal(article.image, image)
  assert.equal(document.description, description, `${file}: 문서 schema 설명 불일치`)
  assert(
    graph.some(node => node['@type'] === 'WebSite'),
    `${file}: WebSite 누락`
  )
  const software = graph.find(node => node['@type'] === 'SoftwareSourceCode')
  assert(software?.version && software.codeRepository, `${file}: 패키지 식별 정보 누락`)
  assert.equal(software.version, pkg.version, `${file}: 패키지 버전 불일치`)
  assert.equal(software.name, pkg.name, `${file}: npm 패키지명 불일치`)
  assert.equal(software.identifier, pkg.name, `${file}: npm 식별자 불일치`)
  assert.equal(software.sameAs, `https://www.npmjs.com/package/${pkg.name}`, `${file}: npm URL 불일치`)
  assert.equal(software.codeRepository, pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, ''), `${file}: 저장소 불일치`)
  assert.equal(software.url, `${pkg.homepage.replace(/\/$/, '')}/`, `${file}: 패키지 문서 주소 불일치`)
  if (file !== 'index.html') {
    const breadcrumb = graph.find(node => node['@type'] === 'BreadcrumbList')
    assert.equal(breadcrumb?.itemListElement.at(-1).item, url, `${file}: breadcrumb 현재 페이지 불일치`)
  }
  if (/^(guide|components)\//.test(file) && file !== 'components/index.html') {
    assert(
      graph.some(node => node['@type'] === 'TechArticle' && node.mainEntityOfPage?.['@id'] === document['@id']),
      `${file}: TechArticle 연결 누락`
    )
  }
  if (file === 'playground.html') {
    assert(!document.mainEntity && !graph.some(node => node['@type'] === 'TechArticle'), '플레이그라운드는 WebPage만 사용')
  }
  if (file.startsWith('components/') && file !== 'components/index.html') {
    checkAnswers(html, url)
    const apiRows = [...(html.split('id="doc-panel-api"')[1] ?? '').split('</main>')[0].matchAll(/<tr\b([^>]*)><td>(.*?)<\/tr>/gs)]
    const rowIds = new Set()
    for (const [, attributes, cells] of apiRows) {
      const id = attrs(attributes).id
      assert(id?.startsWith('api-') && !rowIds.has(id), `${file}: API 항목 ID 누락 또는 중복 ${id}`)
      rowIds.add(id)
      assert(searchIndex.includes(`${new URL(url).pathname}#${id}`), `${file}: 검색 색인 누락 ${id}`)
      const target = `${url}?tab=api#${id}`
      assert(
        elements(cells, 'a').some(a => a.href && new URL(a.href, url).href === target),
        `${target} 복사 링크 누락`
      )
      assert(aiFull.includes(`](${target})`), `${target} AI 링크 누락`)
    }
    const implementation = html.match(/<h2 id="implementation"[^>]*>[^<]*\?.*?<\/h2><p>(.*?)<\/p>/s)?.[1]
    assert(implementation?.includes('<code>'), `${file}: 구현 질문과 API를 설명하는 답변 누락`)
    for (const [table] of html.matchAll(/<table\b[^>]*>.*?<\/table>/gs)) {
      if (!table.includes('<th>설명</th>')) continue
      for (const [index, match] of [...table.matchAll(/<tr\b[^>]*><td>(.*?)<\/tr>/gs)].entries()) {
        const description = match[1].split('</td>').at(-2) ?? ''
        assert(/>[^<>]*[\p{L}\p{N}]/u.test(description), `${file}: API 표 ${index + 1}행 설명 누락`)
      }
    }
    const tip = html.match(/<h2 id="usage-tip"[^>]*>[^<]*\?.*?<\/h2><p>(.*?)<\/p>/s)?.[1] ?? ''
    assert(
      elements(tip, 'a').some(a => a.href?.startsWith('/components/') && new URL(a.href, siteUrl).pathname !== new URL(url).pathname),
      `${file}: 사용 질문과 답변에 관련 컴포넌트 링크 누락`
    )
  }
  // JSON-LD 참조가 동일 graph 안의 실제 entity를 가리키는지 확인한다.
  const ids = new Set(graph.map(node => node['@id']))
  for (const node of graph) {
    for (const key of ['isPartOf', 'about', 'breadcrumb', 'mainEntity', 'mainEntityOfPage']) {
      if (node[key]) assert(ids.has(node[key]['@id']), `${file}: ${key} 참조 대상 누락`)
    }
  }
  // 페이지 내부 링크의 목적지와 명시적인 앵커를 빌드 산출물에서 확인한다.
  for (const link of elements(html, 'a')) {
    assert(!['#!', '#;', '#lnb-link'].includes(link.href), `${file}: 예제 링크 확인 필요 ${link.href}`)
    if (link.href?.startsWith('https://www.krds.go.kr/html/site/component/')) {
      assert(aiIndex.includes(link.href) && aiFull.includes(link.href), `${file}: AI 문서에 KRDS 원문 누락`)
    }
    if (!link.href || !/^(?:\/(?!\/)|\.{1,2}\/|\?)/.test(link.href)) continue
    const target = new URL(link.href, url)
    const pathname = decodeURIComponent(target.pathname).slice(1)
    const targetFile = pathname.endsWith('/') || !pathname ? `${pathname}index.html` : `${pathname}.html`
    if (/\.[a-z0-9]+$/i.test(pathname)) continue
    assert(existsSync(resolve(dist, targetFile)), `${file}: 내부 링크 누락 ${link.href}`)
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1))
      const targetHtml = read(targetFile)
      assert(targetHtml.includes(`id="${id}"`) || targetHtml.includes(`id="${id.normalize('NFKD')}"`), `${file}: 앵커 누락 ${link.href}`)
    }
  }
}
assert.deepEqual([...sitemap].sort(), indexed.sort(), 'sitemap과 색인 대상 HTML이 다름')
// 사이드바나 JS 실행 없이도 홈 본문과 그 다음 페이지에서 모든 문서를 찾을 수 있어야 한다.
const homeUrl = siteUrl + '/'
const directLinks = contentLinks.get(homeUrl)
const fromHome = new Set([homeUrl, ...directLinks])
for (const href of directLinks) {
  for (const path of contentLinks.get(href) ?? []) fromHome.add(path)
}
for (const page of sitemap) assert(fromHome.has(page), `홈 본문에서 두 번 안에 갈 수 없는 문서: ${page}`)
const componentArticle = slug => aiFull.split(`원문: ${siteUrl}/components/${slug}\n`)[1]?.split('\n\n---\n\n')[0]
function checkDefault(slug, name, value) {
  const html = read(`components/${slug}.html`)
  const row = html
    .split(`<code>${name}</code>`)
    .slice(1)
    .some(part => part.split('</tr>')[0].includes(`<td><code>${value}</code></td>`))
  const line = componentArticle(slug)
    ?.split('\n')
    .find(text => text.startsWith(`| ${name} | `))
  assert(row && line?.includes(` | ${value} | `), `${slug}: ${name} 기본값 ${value} 누락`)
}
for (const file of files.filter(file => file.startsWith('components/') && file !== 'components/index.html')) {
  const html = decode(read(file))
  const article = componentArticle(file.slice('components/'.length, -'.html'.length))
  assert(article, `${file}: AI 문서 본문 누락`)
  for (const [, name] of html.matchAll(/<td><code>([A-Z]\w+)\[\]<\/code><\/td>/g)) {
    const declared = text => text.includes(`interface ${name} `) || text.includes(`type ${name} =`)
    assert(declared(html) && declared(article), `${file}: 목록 항목 ${name} 선언 누락`)
  }
}
checkDefault('pagination', 'pageRange', '8')
checkDefault('carousel', 'autoplayDelay', '2500')
checkDefault('carousel', 'speed', '400')

assert(!/메뉴명|타이틀 영역|[1-4]Depth|버튼 영역|title1|content1|공지 내용 표시/.test(aiFull), 'AI 문서의 예제 문구를 확인하세요.')
const button = read('components/button.html')
assert(/id="doc-panel-api"/.test(button) && /<table\b/.test(button), 'API 표가 정적 HTML에 없음')
const faq = read('guide/faq.html')
assert((faq.match(/<h2\b/g) ?? []).length >= 6, 'FAQ 질문·답변이 정적 HTML에 없음')
assert(!read('guide/getting-started.html').includes('아직 npm에 배포하지 않았습니다'), '배포 상태 안내가 오래됨')
for (const url of indexed.filter(url => /^\/(guide|components)\/.+/.test(new URL(url).pathname))) {
  assert(aiIndex.includes(`](${url})`), `llms.txt에 ${url} 누락`)
  const article = aiFull.split(`원문: ${url}\n`)[1]?.split('\n\n---\n\n원문: ')[0]
  assert(article, `llms-full.txt에 ${url} 원문 링크 누락`)
  // 화면에서 복사하는 코드와 AI에 제공하는 코드가 같은지 본문 순서대로 비교한다.
  const path = new URL(url).pathname.slice(1)
  const standalone = read(`ai/${path}.md`)
  const html = read(`${path}.html`)
  const resource = `/ai/${path}.md`
  assert(
    elements(html, 'a').some(link => link.href === resource),
    `${url} Markdown 다운로드 누락`
  )
  assert(
    elements(html, 'link').some(link => link.rel === 'alternate' && link.type === 'text/markdown' && link.href === siteUrl + resource),
    `${url} Markdown 대체 주소 누락`
  )
  assert(aiIndex.includes(`](${url.replace(siteUrl, siteUrl + '/ai')}.md)`), `${url} Markdown 주소 누락`)
  assert(standalone.includes(`${pkg.name}@${pkg.version}`) && standalone.includes(article.trim()), `${url} Markdown 본문 불일치`)
  const main = read(`${path}.html`).split('<main')[1].split('</main>')[0]
  if (path.startsWith('guide/')) {
    const questions = [...main.matchAll(/<h2 id="([^"]+)"[^>]*>(.*?)<\/h2>/gs)].filter(([, , heading]) => plain(heading).endsWith('?'))
    const firstAnswer = { 'guide/application': 'trim()', 'guide/login': 'pending', 'guide/data-lookup': 'done', 'guide/multi-step': 'ref' }[
      path
    ]
    if (firstAnswer) assert(questions.length, `${url} 실습 질문 누락`)
    for (const [index, match] of questions.entries()) {
      const [, id, heading] = match
      assert.match(id, /^[a-z][a-z0-9-]+$/)
      const ref = `](${url}#${id})`
      assert(aiIndex.includes(ref) && article.includes(ref), `${url}#${id} 가이드 질문 링크 누락`)
      const answer = main.slice(match.index + match[0].length).match(/^\s*<p>(.*?)<\/p>/s)?.[1]
      assert(answer && plain(answer), `${url}#${id} 첫 답변 누락`)
      if (firstAnswer && !index) assert(plain(answer).includes(firstAnswer), `${url} 실습 핵심 답변 누락`)
      const parts = article.split(`{#${id}}`)
      assert.equal(parts.length, 2)
      assert.equal(plain(heading), parts[0].trimEnd().split('\n').at(-1).replace(/^## /, '').replace(/[`\s]/g, ''))
      const paragraph = parts[1].trimStart().split('\n\n')[0]
      assert.equal(
        plain(answer),
        paragraph
          .replace(/<\/?a\b[^>]*>/g, '')
          .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
          .replace(/[`*\s]/g, ''),
        `${url}#${id} AI 답변 불일치`
      )
    }
  }
  const blocks = [...main.matchAll(/<pre\b[^>]*>(.*?)<\/pre>/gs)].map(([, code]) => plain(code))
  const examples = [...article.matchAll(/^```[^\n]*\n(.*?)\n```$/gms)].map(([, code]) => code.replace(/\s/g, ''))
  assert.deepEqual(blocks, examples, `${url} 코드 블록 불일치`)
}
assert(aiFull.includes(`${pkg.name}@${pkg.version}`), 'AI 문서 패키지 버전 불일치')
assert(!/^<<< |<ComponentApi name=/m.test(aiFull), 'AI 문서 예제 또는 API 표가 펼쳐지지 않음')
assert(aiFull.includes('| variant |'), 'AI 문서 API 표 누락')
for (const [slug, text] of [
  ['login', '로그인 실습 완료'],
  ['data-lookup', '검색 결과가 없습니다'],
  ['multi-step', '신청 실습이 끝났습니다']
]) {
  const article = aiFull.split(`원문: ${siteUrl}/guide/${slug}\n`)[1]?.split('\n\n---\n\n')[0]
  assert(article?.includes(text), `${slug}: AI 문서에 실습 코드 누락`)
}
const application = aiFull.split(`원문: ${siteUrl}/guide/application\n`)[1]?.split('\n\n---\n\n')[0]
assert(application?.includes('본인확인 수단을 선택하세요.'), 'AI 문서에 민원 신청 예제 코드 누락')
assert(aiFull.includes(pkg.peerDependencies.vue), 'AI 문서 Vue 지원 범위 불일치')
const faqText = aiFull.split(`원문: ${siteUrl}/guide/faq\n`)[1]?.split('\n\n---\n\n')[0]
assert(faqText?.includes('## 라이선스와 AI 도구용 문서는 어디에 있나요?'), 'AI 문서 FAQ 본문 누락')
assert(faqText?.includes('<script setup lang="ts">'), 'AI 문서의 Vue 코드 예제 손상')
for (const file of ['llms.txt', 'llms-full.txt', 'ai/guidelines.md', 'ai/krds-vue.mdc']) {
  assert(read(file).includes(`npm install ${pkg.name}`), `${file}: AI 문서 npm 설치 명령 누락`)
  assert(read(file).includes(`https://www.npmjs.com/package/${pkg.name}`), `${file}: AI 문서 npm 링크 누락`)
}
// 검색 엔진이 읽는 본문에도 실제 npm 설치 명령과 패키지 링크가 있어야 한다.
for (const file of ['index.html', 'guide/getting-started.html', 'guide/faq.html']) {
  const html = read(file)
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/)?.[1] ?? ''
  const text = textContent(parseFragment(body))
  assert(text.includes(`npm install ${pkg.name}`), `${file}: 본문에 정확한 npm 설치 명령 누락`)
  assert(
    elements(body, 'a').some(link => link.href === `https://www.npmjs.com/package/${pkg.name}`),
    `${file}: npm 링크 누락`
  )
}
const readme = readFileSync(resolve(root, 'README.md'), 'utf8')
assert(readme.includes(`npm install ${pkg.name}`), 'README 설치 명령 불일치')
for (const framework of ['vue', 'react', 'angular']) {
  assert(faq.includes(`https://www.npmjs.com/package/@krds.ui/${framework}`), `FAQ: ${framework} 패키지 구분 누락`)
}
process.stdout.write(
  `SEO 검사 통과: ${relative(root, dist)}, 색인 대상 ${indexed.length}개, 검색 제외 ${files.length - indexed.length}개\n`
)
