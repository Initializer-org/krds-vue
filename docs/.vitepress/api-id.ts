// 화면, 검색 색인, AI 문서에서 동일한 항목을 가리키는 주소.
export function apiId(component: string, group: string, name: string) {
  return `api-${component}-${group}-${name}`
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/-$/, '')
    .toLowerCase()
}

/** 손으로 작성한 슬롯, 템플릿 변수, 함수 표는 문서와 첫 번째 셀을 기준으로 한다. */
export const manualId = (file: string, label: string) => apiId(file.split('/').pop()!.replace(/\.md$/, ''), 'field', label.split(/[=(]/)[0])
