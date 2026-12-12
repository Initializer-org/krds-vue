import type { MainMenuItem } from '@krds.ui/vue'
import { componentGroups } from '../../component-groups.ts'

export const npmUrl = 'https://www.npmjs.com/package/@krds.ui/vue'
const gettingStarted = '/guide/getting-started'
const groups = componentGroups.map(({ text, pages }) => ({
  text,
  items: pages.map(([text, slug]) => ({ text, href: `/components/${slug}` }))
}))
const components = { text: '컴포넌트', subItems: groups }
export const desktopMenu: MainMenuItem[] = [
  { text: '시작하기', href: gettingStarted },
  components,
  { text: 'npm 패키지', href: npmUrl, external: true }
]
export const mobileMenu: MainMenuItem[] = [
  {
    text: '시작하기',
    title: '문서',
    items: [
      { text: '설치와 사용법', href: gettingStarted },
      { text: '컴포넌트 목록', href: '/components/' },
      { text: '자주 묻는 질문', href: '/guide/faq' }
    ]
  },
  components
]

const normalize = (text: string) => text.toLowerCase().replace(/[\s-]/g, '')
const pages = groups.flatMap(group => group.items.map(item => ({ ...item, category: group.text })))

export function searchComponents(query: string) {
  const term = normalize(query)
  return pages.filter(item => normalize(item.text).includes(term) || normalize(item.category).includes(term))
}
