// pnpm docs:build 후 실행. --live는 상대 사이트맵을 대조하고 --update는 경로 목록을 갱신한다.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const manifest = resolve(root, 'docs/.vitepress/framework-pages.json')
const pages = JSON.parse(readFileSync(manifest, 'utf8'))
const dist = resolve(root, 'docs/.vitepress/dist')
const local = `https://${readFileSync(resolve(root, 'docs/public/CNAME'), 'utf8').trim()}`
const sites = {
  vue: 'https://krds.initializer.org',
  react: 'https://react.krds.initializer.org',
  angular: 'https://angular.krds.initializer.org'
}
const update = process.argv.includes('--update')
const live = update || process.argv.includes('--live')
const current = Object.keys(sites).find(key => sites[key] === local)
assert(current)
for (const [key, site] of Object.entries(sites)) {
  if (!live && site !== local) continue
  const xml =
    site === local
      ? readFileSync(resolve(dist, 'sitemap.xml'), 'utf8')
      : execFileSync('curl', ['--fail', '--silent', '--show-error', '--retry', '2', '--max-time', '20', `${site}/sitemap.xml`], {
          encoding: 'utf8'
        })
  const routes = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), ([, location]) => {
    const url = new URL(location)
    assert.equal(url.origin, site)
    return url.pathname
  }).sort()
  assert(routes.includes('/') && routes.includes('/components/'), `${site} 기본 경로 누락`)
  if (update) pages[key] = routes
  else
    assert.deepEqual(
      pages[key],
      routes,
      `${site} 경로가 변경되었습니다. node scripts/check-framework-links.mjs --update 후 다시 빌드하세요.`
    )
}
if (update) {
  writeFileSync(manifest, JSON.stringify(pages, null, 2) + '\n')
} else {
  // FAQ의 비교 수치가 페이지 추가·이동으로 오래되지 않도록 검사한다.
  const components = key => pages[key].filter(path => /^\/components\/.+/.test(path))
  const common = components('vue').filter(path => pages.react.includes(path) && pages.angular.includes(path))
  const faq = readFileSync(resolve(dist, 'guide/faq.html'), 'utf8')
  assert.deepEqual(components('vue'), components('angular'))
  assert.equal(common.length, components('react').length)
  for (const count of [common.length, components('vue').length, components('vue').length - common.length]) {
    assert(faq.includes(`${count}개`), 'FAQ 문서 범위 비교를 갱신하세요.')
  }
  for (const [, href] of faq.matchAll(/<a\b[^>]*href="(https:[^"]+)"/g)) {
    const url = new URL(href)
    const key = Object.keys(sites).find(key => sites[key] === url.origin)
    if (key) assert(pages[key].includes(url.pathname), `다른 프레임워크의 문서가 없습니다: ${href}`)
  }
  // 독립 예제인 플레이그라운드는 공통 탐색 메뉴를 사용하지 않는다.
  const paths = pages[current].filter(path => path !== '/playground')
  for (const path of paths) {
    const file = path.slice(1) + (path.endsWith('/') ? 'index.html' : '.html')
    const html = readFileSync(resolve(dist, file), 'utf8')
    const menus = Array.from(html.matchAll(/<ul\b[^>]*class="framework-switch-menu"[^>]*>(.*?)<\/ul>/gs), match => match[1])
    assert.equal(menus.length, 2, `${path} 모바일·데스크톱 메뉴 확인 필요`)
    for (const [key, site] of Object.entries(sites)) {
      if (site === local) continue
      const missing = !pages[key].includes(path)
      const target = missing ? (path.startsWith('/components/') ? '/components/' : '/') : path
      assert(pages[key].includes(target))
      for (const menu of menus) {
        const links = [...menu.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs)].filter(([, href]) => href.startsWith(site + '/'))
        assert.equal(links.length, 1)
        assert.equal(links[0][1], site + target, `${path} → ${site} 전환 오류`)
        assert.equal(links[0][2].includes('framework-switch-note'), missing, `${path} 대체 경로 안내 오류`)
      }
    }
  }
  process.stdout.write(`문서 ${paths.length}개의 모바일·데스크톱 프레임워크 링크 검사 통과\n`)
}
