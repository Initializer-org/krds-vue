/** pnpm build && pnpm docs:build 후 배포할 예제를 개별 파일로 컴파일한다. */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const contents = readFileSync(resolve(root, 'docs/.vitepress/dist/llms-full.txt'), 'utf8')
// node_modules에서 프레임워크 타입을 찾을 수 있도록 저장소 아래에 생성한다.
const dir = mkdtempSync(resolve(root, '.docs-examples-'))
try {
  let count = 0
  for (const article of contents.split('\n원문: ').slice(1)) {
    const slug = new URL(article.split('\n')[0]).pathname.slice(1).replace(/[^\w-]/g, '-')
    const body = article.split('\n## API\n')[0]
    let index = 0
    for (const [, lang, code] of body.matchAll(/^```([^\n]*)\n(.*?)\n```$/gms)) {
      index++
      if (lang !== 'vue') continue
      // Media의 네이티브 track 슬롯만 보여 주는 마크업 조각은 독립 SFC가 아니다.
      if (slug === 'components-media' && code.startsWith('<KrdsMedia ')) continue
      writeFileSync(resolve(dir, `${slug}-${index}.vue`), code)
      count++
    }
  }
  assert(count >= 144, `문서에서 추출한 예제가 부족합니다 (${count})`)
  const config = {
    compilerOptions: {
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      target: 'ES2022',
      module: 'preserve',
      moduleResolution: 'Bundler',
      lib: ['ES2022', 'DOM', 'DOM.Iterable'],
      jsx: 'preserve',
      types: [],
      paths: { [pkg.name]: [resolve(root, pkg.exports['.'].types)] }
    },
    include: ['./*.vue', resolve(root, 'global.d.ts')],
    vueCompilerOptions: { strictTemplates: true }
  }
  const project = resolve(dir, 'tsconfig.json')
  writeFileSync(project, JSON.stringify(config))
  execFileSync('vue-tsc', ['-p', project], { stdio: 'inherit' })
  process.stdout.write(`배포 예제 ${count}개 타입 검사 통과\n`)
} finally {
  rmSync(dir, { recursive: true, force: true })
}
