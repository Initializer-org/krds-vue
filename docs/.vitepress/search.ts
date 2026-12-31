import { resolve } from 'node:path'
import type { DefaultTheme } from 'vitepress'
import { apiId } from './api-id.ts'
import { componentGroups } from './component-groups.ts'
import { loadApi } from './llms.ts'

const aliases: Record<string, string[]> = {
  'date-input': ['날짜입력', '달력', '데이트피커', 'datepicker', 'dateinput'],
  'file-upload': ['파일업로드', '파일첨부', '첨부파일', 'fileupload'],
  'range-slider': ['슬라이더', '범위슬라이더', 'rangeslider', '음량'],
  media: ['자막', 'webvtt', '원고', '동영상'],
  breadcrumb: ['브레드크럼', '경로', '현재위치', 'breadcrumb'],
  pagination: ['페이징', '페이지이동', '페이지네이션'],
  table: ['테이블', '데이터표'],
  modal: ['팝업', '다이얼로그', 'dialog'],
  input: ['텍스트입력', '입력란', '텍스트필드', 'textinput'],
  'language-switcher': ['언어선택', '언어변경', 'languageswitcher'],
  checkbox: ['체크박스'],
  select: ['드롭다운', '셀렉트', '선택상자']
}
const pages = new Map(componentGroups.flatMap(group => group.pages))
const srcDir = resolve(import.meta.dirname, '..')

export const searchOptions: DefaultTheme.LocalSearchOptions = {
  miniSearch: {
    options: {
      // 검색어는 브라우저에서 기본 구분자로 나뉜다. 색인에만 별칭을 넣어 제목 표기를 보존한다.
      tokenize(text, field) {
        const terms = text.split(/[\s\p{Z}\p{P}]+/u)
        const slug = field === 'title' && pages.get(text)
        if (slug) {
          const korean = text.split(/\s+[A-Za-z]/)[0].replace(/\s+/g, '')
          terms.push(korean, slug.replace(/-/g, ''), ...(aliases[slug] ?? []))
        }
        return terms
      }
    },
    searchOptions: { boost: { title: 8, titles: 1, text: 1 }, fuzzy: 0.12 }
  },
  async _render(source, env, md) {
    const html = await md.renderAsync(source, env)
    if (env.frontmatter?.search === false || env.relativePath?.startsWith('frame/')) return ''
    const indexed = html.replace(
      /<tr id="(api-[^"]+)">\s*<td><code>(.*?)<\/code>.*?<\/tr>/gs,
      (_, id, label) => `<h3>${label} <a href="#${id}"></a></h3>`
    )
    if (!indexed.includes('<ComponentApi ')) return indexed
    // 컴포넌트별 제목 바로 아래에서 표를 검색 전용 섹션으로 바꾼다.
    const data = await loadApi(srcDir)
    return indexed.replace(/<ComponentApi name="(\w+)"\s*\/>/g, (_, component: string) => {
      const sections: string[] = []
      const item = data[component]
      if (!item) throw new Error(`API 누락: ${component}`)
      const groups = { prop: item.props, event: item.events, slot: item.slots }
      for (const [kind, rows] of Object.entries(groups)) {
        for (const row of rows) {
          const id = apiId(component, kind, row.name)
          sections.push(
            `<h3>${md.utils.escapeHtml(row.name)} <a href="#${id}"></a></h3><p>${md.utils.escapeHtml(row.description ?? '')}</p>`
          )
        }
      }
      return sections.join('\n')
    })
  }
}
