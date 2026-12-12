import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, postcssIsolateStyles } from 'vitepress'
import type { MarkdownRenderer } from 'vitepress'
import { componentGroups, krdsGuides } from './component-groups.ts'
import { aiFiles, writeAiFiles } from './llms.ts'
import { includedLastUpdated } from './last-updated.ts'
import { pageDescription } from './pages.ts'
import { manualId } from './api-id.ts'
import { searchOptions } from './search.ts'
import { documentationHead, documentationTitle } from './seo.ts'

const root = resolve(import.meta.dirname, '../..')
const { name: packageName, version } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8')) as { name: string; version: string }

const siteUrl = 'https://krds.initializer.org'
const siteDescription =
  'Initializer Team의 @krds.ui/vue 문서입니다. KRDS 기준의 공공서비스 화면을 Vue 3로 구성하는 커뮤니티 라이브러리로, 접근성 자동 검사와 Nuxt SSR을 지원합니다.'

/** 옛 Storybook 주소(/?path=/docs/<id>, /iframe.html?id=<id>)를 새 문서 페이지로 옮긴다 (이미 공유된 링크 보존) */
const storybookRedirect = `(() => {
  const params = new URLSearchParams(location.search)
  const id = location.pathname === '/iframe.html' ? params.get('id') : location.pathname === '/' ? params.get('path')?.replace(/^\\/(docs|story)\\//, '') : null
  if (!id) return
  const slugs = ${JSON.stringify(componentGroups.flatMap(group => group.pages.map(([, slug]) => slug)))}
  const name = /^components-[a-z]+-krds([a-z]+)--/.exec(id)?.[1]
  const slug = id.startsWith('directives-v-sr-only') ? 'sr-only' : slugs.find(slug => slug.replace(/-/g, '') === name)
  location.replace(slug ? '/components/' + slug : id.startsWith('krds-vue-') ? '/guide/getting-started' : '/')
})()`

/**
 * 컴포넌트 문서의 '## API' 제목을 경계로 개요 / API 레퍼런스 탭 패널을 일반 HTML로 감싼다 (DocTabs는 탭 목록만 그림).
 * 본문을 컴포넌트 슬롯에 넣지 않아야 Vue가 정적 내용을 문자열로 묶어 페이지 JS가 커지지 않는다
 */
const docTabs = (md: MarkdownRenderer) => {
  md.core.ruler.push('doc-tabs', state => {
    if (!state.env.relativePath?.startsWith('components/')) return
    const { tokens } = state
    const isH2 = (index: number) => tokens[index].type === 'heading_open' && tokens[index].tag === 'h2'
    const api = tokens.findIndex((_, index) => isH2(index) && tokens[index + 1].content === 'API')
    if (api < 0) return
    // 메타데이터에서 만들지 않는 표에도 같은 공유 주소를 붙인다.
    for (let i = api + 3; i < tokens.length; i++) {
      const row = tokens[i]
      if (row.type !== 'tr_open' || tokens[i + 1]?.type !== 'td_open') continue
      const cell = tokens[i + 2]
      const name = cell.children?.find(token => token.type === 'code_inline')?.content
      if (!name) continue
      const id = manualId(state.env.relativePath, name)
      row.attrSet('id', id)
      cell.children?.push(
        Object.assign(new state.Token('html_inline', '', 0), {
          content: `<ApiLink id="${id}" label="${md.utils.escapeHtml(name)}" />`
        })
      )
    }
    const first = tokens.findIndex((_, index) => isH2(index))
    const html = (content: string) => Object.assign(new state.Token('html_block', '', 0), { content })
    const panel = (tab: string) =>
      `<div id="doc-panel-${tab}" class="doc-tab-panel" data-tab="${tab}" role="tabpanel" aria-labelledby="doc-tab-${tab}">\n`
    tokens.splice(api, 3, html(`</div>\n${panel('api')}`))
    tokens.splice(first, 0, html(`<div class="doc-tabs" data-active="overview">\n<DocTabs />\n${panel('overview')}`))
    tokens.push(html('</div>\n</div>\n'))
  })
}

/** 컴포넌트 문서의 설명 문단 아래에 KRDS 공식 가이드 링크 칩을 넣는다 (component-groups.ts의 krdsGuides) */
const krdsGuideLink = (md: MarkdownRenderer) => {
  md.core.ruler.push('krds-guide-link', state => {
    const guide = krdsGuides[/^components\/(.+)\.md$/.exec(state.env.relativePath ?? '')?.[1] ?? '']
    if (!guide) return
    const { tokens } = state
    const h1 = tokens.findIndex(token => token.type === 'heading_close' && token.tag === 'h1')
    const description = tokens.findIndex((token, index) => index > h1 && token.type === 'paragraph_close')
    if (h1 < 0 || description < 0) return
    const entries = Object.entries(guide)
    // 가이드가 하나면 'KRDS 가이드', 여럿이면 가이드 이름 (화면낭독기에는 'KRDS'를 붙여 읽힌다)
    const links = entries.map(
      ([name, code]) =>
        `<a href="https://www.krds.go.kr/html/site/component/component_${code}.html" target="_blank" rel="noreferrer" title="새 창 열림">${entries.length > 1 ? `<span class="sr-only">KRDS </span>${name}` : 'KRDS 가이드'}</a>`
    )
    tokens.splice(
      description + 1,
      0,
      Object.assign(new state.Token('html_block', '', 0), { content: `<p class="krds-guides">${links.join('')}</p>\n` })
    )
  })
}

export default defineConfig({
  lang: 'ko-KR',
  title: 'KRDS Vue',
  description: siteDescription,
  cleanUrls: true,
  // public/ai/guidelines.md는 AI 지침 원본 파일이지 문서 페이지가 아니다 (중복 페이지·사이트맵 노출 방지)
  srcExclude: ['public/**'],
  markdown: {
    config: md => {
      // 짧은 질문 ID를 도입하기 전에 공유된 VitePress 한글 주소도 유지한다.
      md.core.ruler.push('guide-question-alias', state => {
        if (!/^guide\/(ai|application|login|data-lookup|multi-step)\.md$/.test(state.env.relativePath ?? '')) return
        state.tokens.forEach((token, index) => {
          if (token.type !== 'heading_open' || token.tag !== 'h2') return
          const inline = state.tokens[index + 1]
          const question = inline.content.replace(/ \{#[\w-]+\}$/, '')
          if (!question.endsWith('?')) return
          const id = question.slice(0, -1).normalize('NFKD').toLowerCase().replace(/\s+/g, '-')
          inline.children?.unshift(
            Object.assign(new state.Token('html_inline', '', 0), {
              content: `<span id="${md.utils.escapeHtml(id)}" aria-hidden="true"></span>`
            })
          )
        })
      })
      krdsGuideLink(md)
      docTabs(md)
    }
  },
  // 페이지 수정일 표시와 사이트맵 lastmod (배포 워크플로는 전체 히스토리로 체크아웃)
  lastUpdated: true,
  sitemap: {
    hostname: siteUrl,
    // iframe 예제 페이지는 검색 대상에서 제외
    transformItems: items => items.filter(item => !item.url.startsWith('frame/') && !/^404(?:\.html)?$/.test(item.url))
  },
  head: [
    ['script', {}, storybookRedirect],
    ['link', { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/favicon.svg' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#256ef4' }],
    ['meta', { name: 'author', content: 'Initializer Team' }],
    [
      'meta',
      { name: 'keywords', content: 'KRDS, KRDS Vue, Vue 3, Vue 컴포넌트, TypeScript, 디자인 시스템, 정부 디자인 시스템, 공공 웹서비스' }
    ],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'KRDS Vue' }],
    ['meta', { property: 'og:locale', content: 'ko_KR' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    // VitePress 다크 모드를 KRDS 고대비 모드로 연결
    [
      'script',
      {},
      `(() => {
        const html = document.documentElement
        const sync = () => (html.dataset.krdsMode = html.classList.contains('dark') ? 'high-contrast' : 'light')
        new MutationObserver(sync).observe(html, { attributes: true, attributeFilter: ['class'] })
        sync()
      })()`
    ]
  ],
  // frontmatter.head에 저장해야 SPA 화면 이동에서도 canonical과 JSON-LD가 함께 갱신된다.
  transformPageData(pageData, { siteConfig }) {
    pageData.lastUpdated = includedLastUpdated(siteConfig.srcDir, pageData.relativePath, pageData.lastUpdated)
    if (!pageData.frontmatter.description && !pageData.relativePath.startsWith('frame/')) {
      const description = pageDescription(resolve(siteConfig.srcDir, pageData.relativePath))
      if (description)
        pageData.description = pageData.relativePath.startsWith('components/')
          ? `KRDS Vue의 ${pageData.title}. ${description}`
          : description
    }
    pageData.frontmatter.head = [
      ...(pageData.frontmatter.head ?? []),
      ...documentationHead({
        siteUrl,
        siteName: 'KRDS Vue',
        siteDescription,
        framework: 'Vue 3',
        packageName,
        version,
        license: 'MIT',
        repository: 'https://github.com/Initializer-org/krds-vue',
        pageData,
        title: documentationTitle(pageData, siteConfig.site.title, siteConfig.site.titleTemplate),
        description: pageData.description || siteDescription
      })
    ]
  },
  transformHead({ pageData }) {
    // 기본 404는 transformPageData를 거치지 않는 VitePress 가상 페이지다.
    if (pageData.relativePath === '404.md') return [['meta', { name: 'robots', content: 'noindex, follow' }]]
    return []
  },
  // 기존 AI 도구용 파일도 최신 문서로 생성한다.
  async buildEnd(siteConfig) {
    await writeAiFiles(siteConfig.srcDir, siteConfig.outDir, siteUrl)
  },
  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: '' },
    // 새 창으로 여는 본문 링크에 ↗ 표시 (예제 영역 .vp-raw는 격리돼 붙지 않음)
    externalLinkIcon: true,
    nav: [
      // KRDS Vue · React · Angular 전환 (theme/FrameworkSwitch.vue)
      { component: 'FrameworkSwitch', props: { current: 'vue' } },
      { text: '시작하기', link: '/guide/getting-started' },
      { text: '컴포넌트', link: '/components/' },
      { text: '플레이그라운드', link: '/playground' },
      { text: `v${version}`, link: 'https://github.com/Initializer-org/krds-vue/blob/main/CHANGELOG.md' }
    ],
    sidebar: [
      {
        text: '가이드',
        items: [
          { text: '시작하기', link: '/guide/getting-started' },
          { text: '민원 신청서 만들기', link: '/guide/application' },
          { text: '로그인 폼과 오류 처리', link: '/guide/login' },
          { text: '데이터 조회와 재시도', link: '/guide/data-lookup' },
          { text: '다단계 신청서 만들기', link: '/guide/multi-step' },
          { text: 'AI로 개발하기', link: '/guide/ai' },
          { text: '자주 묻는 질문', link: '/guide/faq' },
          { text: '컴포넌트 목록', link: '/components/' }
        ]
      },
      ...componentGroups.map(group => ({
        text: group.text,
        collapsed: false,
        items: group.pages.map(([name, slug]) => ({ text: name, link: `/components/${slug}` }))
      }))
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Initializer-org/krds-vue' },
      { icon: 'npm', link: 'https://www.npmjs.com/package/@krds.ui/vue' }
    ],
    editLink: {
      pattern: 'https://github.com/Initializer-org/krds-vue/edit/main/docs/:path',
      text: '이 페이지 수정하기'
    },
    search: {
      provider: 'local',
      options: {
        ...searchOptions,
        translations: {
          button: { buttonText: '검색', buttonAriaLabel: '검색' },
          modal: {
            displayDetails: '상세 목록 표시',
            resetButtonTitle: '검색어 지우기',
            backButtonTitle: '검색 닫기',
            noResultsText: '검색 결과가 없습니다',
            footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' }
          }
        }
      }
    },
    outline: { label: '이 페이지에서' },
    docFooter: { prev: '이전', next: '다음' },
    lastUpdated: { text: '마지막 수정', formatOptions: { dateStyle: 'medium', forceLocale: true } },
    darkModeSwitchLabel: '선명하게 (어두운 배경)',
    lightModeSwitchTitle: '기본 (밝은 배경)으로 전환',
    darkModeSwitchTitle: '선명하게 (어두운 배경)으로 전환',
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',
    // 왼쪽 저작권, 오른쪽 링크 한 줄(style.css). 화면 순서와 DOM 순서를 맞추려고 message에 저작권, copyright에 링크를 둔다
    footer: {
      message:
        'Copyright © 2025 Initializer Team. <a href="https://github.com/Initializer-org/krds-vue/blob/main/LICENSE">MIT License</a>로 배포됩니다.',
      copyright: [
        ['GitHub', 'https://github.com/Initializer-org/krds-vue'],
        ['npm', 'https://www.npmjs.com/package/@krds.ui/vue'],
        ['변경 기록', 'https://github.com/Initializer-org/krds-vue/blob/main/CHANGELOG.md'],
        ['KRDS 공식 사이트', 'https://www.krds.go.kr']
      ]
        .map(([text, href]) => `<a href="${href}">${text}</a>`)
        .join('')
    }
  },
  vite: {
    plugins: [
      {
        // 개발 서버에서도 내려받기 링크가 정적 빌드와 같은 내용을 돌려준다.
        name: 'krds-ai-files',
        configureServer(server) {
          const docsDir = resolve(import.meta.dirname, '..')
          server.middlewares.use(async (request, response, next) => {
            const path = request.url?.split('?')[0] ?? ''
            if (!/^\/(?:ai\/.+\.mdc?|llms(?:-full)?\.txt)$/.test(path)) return next()
            try {
              const content = (await aiFiles(docsDir, siteUrl)).get(path.slice(1))
              if (!content) return next()
              const type = path.endsWith('.txt') ? 'text/plain' : 'text/markdown'
              response.setHeader('Content-Type', `${type}; charset=utf-8`)
              response.end(content)
            } catch (error) {
              next(error)
            }
          })
        }
      }
    ],
    resolve: {
      alias: [
        // 예제 코드를 그대로 복사해 쓸 수 있도록 패키지 이름으로 import하고, 빌드는 소스를 사용
        { find: /^@krds\.ui\/vue$/, replacement: resolve(root, 'src/index.ts') },
        // KRDS CSS의 이미지·폰트(저장소 public/img, public/fonts)를 Vite 자산으로 번들 (저장소 public/은 라이브러리 dist로 복사되므로 문서 전용 파일은 docs/public에 둔다)
        { find: '@krds-assets', replacement: resolve(root, 'public') },
        { find: '@', replacement: resolve(root, 'src') }
      ]
    },
    define: {
      __KRDS_VERSION__: JSON.stringify(version)
    },
    css: {
      postcss: {
        plugins: [
          // 예제 영역(.vp-raw)에 VitePress 본문·기본 스타일(vp-doc.css, base.css)이 새지 않도록 격리
          postcssIsolateStyles(),
          {
            // KRDS는 html font-size를 62.5%(1rem = 10px)로 두므로, 16px 기준인 VitePress 테마의 rem을 px로 고정한다
            postcssPlugin: 'vitepress-rem-to-px',
            Declaration(decl) {
              if (decl.source?.input.file?.includes('/node_modules/vitepress/') && decl.value.includes('rem')) {
                decl.value = decl.value.replace(/(\d*\.?\d+)rem\b/g, (_, value: string) => `${Number(value) * 16}px`)
              }
            }
          }
        ]
      },
      preprocessorOptions: {
        scss: {
          quietDeps: true,
          silenceDeprecations: ['import'],
          // KRDS CSS의 자산 경로는 배포 CSS 기준 상대 경로($url: '.')이므로 문서 사이트에서는 별칭으로 바꾼다
          additionalData: `@use '${resolve(root, 'src/styles/common/path')}' with ($url: '@krds-assets');`
        }
      }
    }
  }
})
