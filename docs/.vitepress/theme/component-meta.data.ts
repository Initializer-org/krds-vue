import { readFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import ts from 'typescript'
import { defineLoader } from 'vitepress'
import { createChecker } from 'vue-component-meta'

export interface ComponentApi {
  types?: string
  props: { name: string; type: string; default?: string; required: boolean; description: string }[]
  events: { name: string; type: string; description: string }[]
  slots: { name: string; description: string }[]
}

/** Props와 이벤트에서 참조하는 데이터 구조와 그 안의 하위 타입을 한 번씩 표시한다. */
function dataTypes(types: string[], declarations: Map<string, string>) {
  const names = new Set<string>()
  function collect(text: string) {
    for (const name of text.match(/\b[A-Z]\w*\b/g) ?? []) {
      if (declarations.has(name)) names.add(name)
    }
  }
  types.forEach(collect)
  for (const name of names) collect(declarations.get(name)!)
  return [...names].map(name => declarations.get(name)).join('\n\n')
}

declare const data: Record<string, ComponentApi>
export { data }

const root = resolve(import.meta.dirname, '../../..')
const stripUndefined = (type: string) => type.replace(/ \| undefined$/, '')

/** 런타임 emits 객체의 키에 단 JSDoc 설명 (vue-component-meta가 읽지 못해 직접 꺼낸다) */
const emitDescriptions = (source: ts.SourceFile) => {
  const descriptions: Record<string, string> = {}
  const visit = (node: ts.Node) => {
    if (ts.isPropertyAssignment(node) && node.name.getText(source) === 'emits' && ts.isObjectLiteralExpression(node.initializer)) {
      for (const property of node.initializer.properties) {
        const name = property.name && (ts.isStringLiteral(property.name) ? property.name.text : property.name.getText(source))
        const doc = ts
          .getJSDocCommentsAndTags(property)
          .filter(ts.isJSDoc)
          .map(jsDoc => ts.getTextOfJSDocComment(jsDoc.comment) ?? '')
          .join(' ')
          .trim()
        if (name && doc) descriptions[name] = doc
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return descriptions
}

/** 컴포넌트 소스의 props 정의·JSDoc에서 API 표를 만든다 (vue-component-meta) */
export default defineLoader({
  watch: ['../../../src/components/*/Krds*.ts', '../../../src/types/index.ts'],
  load(files): Record<string, ComponentApi> {
    const checker = createChecker(resolve(root, 'tsconfig.json'), { forceUseTs: true, printer: { newLine: 1 } })
    const shared = resolve(root, 'src/types/index.ts')
    const declarations = new Map<string, string>()
    const choices = new Map<string, string>()
    const sources = [...new Set([...files, shared])].map(file =>
      ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
    )
    for (const source of sources) {
      for (const node of source.statements) {
        if (!ts.isInterfaceDeclaration(node) && !ts.isTypeAliasDeclaration(node)) continue
        if (ts.isTypeAliasDeclaration(node) && ts.isUnionTypeNode(node.type) && node.type.types.every(ts.isLiteralTypeNode)) {
          choices.set(node.name.text, node.type.getText(source))
        }
        if (source.fileName !== shared) declarations.set(node.name.text, node.getFullText(source).trim())
      }
    }
    const expand = (text: string) => text.replace(/\b[A-Z]\w*\b/g, name => (choices.has(name) ? `${name} (${choices.get(name)})` : name))
    return Object.fromEntries(
      sources
        .filter(source => source.fileName !== shared)
        .map(source => {
          const file = source.fileName
          const meta = checker.getComponentMeta(file)
          const eventDocs = emitDescriptions(source)
          const constants = new Map<string, string>()
          for (const node of source.statements) {
            if (!ts.isVariableStatement(node) || !(node.declarationList.flags & ts.NodeFlags.Const)) continue
            for (const item of node.declarationList.declarations) {
              if (item.initializer && ts.isLiteralExpression(item.initializer))
                constants.set(item.name.getText(), item.initializer.getText())
            }
          }
          const props = meta.props.filter(prop => !prop.global)
          const types = dataTypes(
            [...props, ...meta.events].map(item => item.type).filter(type => !choices.has(stripUndefined(type))),
            declarations
          )
          return [
            basename(file, '.ts'),
            {
              types,
              props: props.map(prop => ({
                name: prop.name,
                type: expand(stripUndefined(prop.type)),
                default: prop.default === 'undefined' ? undefined : (constants.get(prop.default ?? '') ?? prop.default),
                required: prop.required,
                description: prop.description
              })),
              events: meta.events.map(event => ({
                name: event.name,
                type: event.type,
                description: event.description || (eventDocs[event.name] ?? '')
              })),
              slots: meta.slots.map(slot => ({ name: slot.name, description: slot.description }))
            }
          ]
        })
    )
  }
})
