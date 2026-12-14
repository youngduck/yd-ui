#!/usr/bin/env node
/**
 * specs/*.yaml(컴포넌트 단일 소스)에서 코드·CSS·문서를 만든다.
 *
 *   pnpm specs         생성 파일을 다시 쓴다
 *   pnpm specs:check   다시 만들었을 때 디스크와 다르면 실패한다 (생성 파일을 손으로 고쳤거나 생성을 잊은 경우)
 *
 * 스펙 하나가 만드는 것 (키가 있을 때만):
 *   variants          → <Name>.gen.ts      cva · 타입 · Storybook argTypes
 *                       모양 prop 이 없는 컴포넌트(CheckBox·Table 등)는 variants 를 빼고 토큰·Props 표만 둔다
 *   base              → token.components.<name>.css 전체
 *   tokens            → token.semantic.css 의 @generated:<tokenRegion> 영역
 *   docs(기본 켜짐)   → ui-docs-site/components/<docs>.md 의 @generated:<docs> 영역
 *   tables            → 같은 문서 안 다른 위치의 Props 표 (Table 의 Th·Col 처럼 사이에 설명이 끼는 경우)
 *
 * 다른 파일 안에 끼워 넣는 결과는 @generated:<이름> ~ @end:<이름> 표시 사이만 바꾼다.
 * 표시가 없으면 어디에 넣을지 모르므로 멈춘다 — 처음 한 번은 사람이 표시를 넣는다.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import YAML from 'yaml'
import * as prettier from 'prettier'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const SPECS_DIR = path.join(ROOT, 'specs')
const CHECK = process.argv.includes('--check')

const kebab = s => s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
const camel = s => s[0].toLowerCase() + s.slice(1)
const cap = s => s[0].toUpperCase() + s.slice(1)
const q = s => `'${String(s).replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`
const key = s => (/^[A-Za-z_$][\w$]*$/.test(s) ? s : q(s))
// YAML 설명문의 <button> 같은 태그를 그대로 두면 VitePress(Vue)는 닫히지 않은 태그로 보고 빌드가 깨지고,
// Storybook 은 진짜 요소로 그린다. 백틱 밖에 있는 태그만 인라인 코드로 감싼다.
const md = s => String(s).replace(/`[^`]*`|<\/?[A-Za-z][^<>]*>/g, m => (m[0] === '`' ? m : `\`${m}\``))
// 마크다운 표 칸 안에서는 | 가 칸 구분자라 이스케이프한다
const cell = s => md(s).replaceAll('|', '\\|')
const banner = (spec, open, close = '') =>
  `${open} 자동 생성: specs/${spec.file} → scripts/gen-specs.js. 직접 고치지 말 것.${close}`

// 옵션은 class 문자열 하나로 적어도 되고 { class, description } 으로 적어도 된다
const options = v =>
  Object.entries(v.options).map(([name, o]) => [name, typeof o === 'object' && o ? o : { class: o ?? '' }])

const comment = (text, indent) => {
  const [first, ...rest] = String(text).trimEnd().split('\n')
  return `${indent}/* ${[first, ...rest.map(l => `${indent}   ${l}`)].join('\n')} */`
}

/* ---------- 생성기: 스펙 → 파일 내용 ---------- */

function cvaCall(fnName, part) {
  const variants = Object.entries(part.variants ?? {})
    .map(([k, v]) => {
      const opts = options(v).map(
        ([o, d]) => `${d.description ? `/** ${d.description} */\n` : ''}${key(o)}: ${q(d.class ?? '')}`,
      )
      return `${key(k)}: {\n${opts.join(',\n')}\n}`
    })
    .concat(Object.entries(part.states ?? {}).map(([k, s]) => `${key(k)}: { true: ${q(s.class)} }`))
  const compounds = (part.compounds ?? []).map(c => {
    const when = Object.entries(c.when).map(([k, v]) => `${key(k)}: ${q(v)}`)
    return `{ ${when.join(', ')}, class: ${q(c.class)} }`
  })
  const defaults = Object.entries(part.variants ?? {})
    .filter(([, v]) => v.default != null)
    .map(([k, v]) => `${key(k)}: ${q(v.default)}`)
  const body = [
    `variants: { ${variants.join(',\n')} }`,
    compounds.length && `compoundVariants: [${compounds.join(',\n')}]`,
    defaults.length && `defaultVariants: { ${defaults.join(', ')} }`,
  ].filter(Boolean)
  return `export const ${fnName} = cva(${q(part.className)}, {\n${body.join(',\n')}\n})`
}

function genVariantsTs(spec) {
  const fn = `${camel(spec.name)}Variants`
  const parts = Object.entries(spec.parts ?? {}).map(([name, p]) =>
    cvaCall(`${camel(spec.name)}${cap(name)}Variants`, p),
  )

  const argTypes = Object.entries(spec.variants)
    .map(([k, v]) => {
      const desc = [
        v.description && md(v.description),
        options(v)
          .filter(([, d]) => d.description)
          .map(([o, d]) => `${o}: ${md(d.description)}`)
          .join(' / '),
      ]
        .filter(Boolean)
        .join(' — ')
      return `${key(k)}: {
        options: [${Object.keys(v.options).map(q).join(', ')}],
        control: { type: ${q(v.control ?? 'select')} as const },
        ${desc ? `description: ${q(desc)},` : ''}
        ${v.default != null ? `table: { defaultValue: { summary: ${q(v.default)} } },` : ''}
      }`
    })
    .concat(
      Object.entries(spec.states ?? {}).map(
        ([k, s]) => `${key(k)}: { control: { type: 'boolean' as const }, description: ${q(s.description)} }`,
      ),
    )

  const typeLines = Object.keys(spec.variants)
    .concat(Object.keys(spec.states ?? {}))
    .map(k => `export type ${spec.name}${cap(k)} = VariantProps<typeof ${fn}>['${k}']`)

  const docs = spec.guidelines
    ? `\n/** Storybook Docs 상단 설명 */\nexport const ${camel(spec.name)}DocsDescription = ${q(docsDescription(spec)).replaceAll('\n', '\\n')}\n`
    : ''

  return `${banner(spec, '//')}
import { cva, type VariantProps } from 'class-variance-authority'

${[cvaCall(fn, spec), ...parts].join('\n\n')}

${typeLines.join('\n')}

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const ${camel(spec.name)}ArgTypes = { ${argTypes.join(',\n')} }
${docs}`
}

function docsDescription(spec) {
  const g = spec.guidelines ?? {}
  return [
    md(spec.description),
    g.layout?.length && `\n**사용 규칙**\n${g.layout.map(l => `- ${md(l)}`).join('\n')}`,
    g.a11y?.length && `\n**접근성**\n${g.a11y.map(l => `- ${md(l)}`).join('\n')}`,
  ]
    .filter(Boolean)
    .join('\n')
}

const cssBlock = (selector, style) =>
  `  ${selector} {\n${Object.entries(style)
    .map(([k, v]) => `    ${k}: ${v};`)
    .join('\n')}\n  }`

function genComponentCss(spec) {
  const blocks = [cssBlock(`.${spec.className}`, spec.base)].concat(
    (spec.compounds ?? []).filter(c => c.style).map(c => cssBlock(`.${c.class}`, c.style)),
  )
  return `${banner(spec, '/*', ' */')}
@layer components {
${blocks.join('\n\n')}
}
`
}

// tokens 는 { --이름: 값 } 하나, 또는 [{ group, note?, vars }] 묶음 목록.
// 값 자리에 { value, note } 를 쓰면 note 가 그 토큰 바로 위 주석이 된다.
function genTokenRegion(spec) {
  const groups = Array.isArray(spec.tokens) ? spec.tokens : [{ vars: spec.tokens }]
  return groups
    .map(g => {
      const head = g.group ? [comment(g.note ? `${g.group}\n${g.note}` : g.group, '  ')] : []
      const vars = Object.entries(g.vars).map(([k, v]) =>
        typeof v === 'object' ? `${comment(v.note, '  ')}\n  ${k}: ${v.value};` : `  ${k}: ${v};`,
      )
      return [...head, ...vars].join('\n')
    })
    .join('\n\n')
}

const propRow = p => {
  const def = p.required ? '**필수**' : p.default == null || p.default === '-' ? '-' : `\`${p.default}\``
  return `| \`${p.name}\` | \`${String(p.type).replaceAll('|', '\\|')}\` | ${def} | ${cell(p.description)} |`
}

// 훅 옵션 표(Toast·ConfirmDialog)는 '옵션 | 타입' 머리글과 ### 제목을 쓰므로 둘 다 스펙에서 바꿀 수 있게 한다
function propsTable(heading, columns, rows) {
  const cols = columns ?? ['Prop', 'Type', 'Default', 'Description']
  return [
    heading.startsWith('#') ? heading : `## ${heading}`,
    '',
    `| ${cols.join(' | ')} |`,
    `|${cols.map(c => '-'.repeat(Math.max(c.length, 4) + 2)).join('|')}|`,
    ...rows,
  ].join('\n')
}

function genDocsRegion(spec) {
  const g = spec.guidelines ?? {}
  const rows = Object.entries(spec.variants ?? {})
    .map(([k, v]) => {
      const type = Object.keys(v.options)
        .map(o => `'${o}'`)
        .join(' \\| ')
      const desc = [
        v.description && cell(v.description),
        ...options(v)
          .filter(([, d]) => d.description)
          .map(([o, d]) => `${o}: ${cell(d.description)}`),
      ]
        .filter(Boolean)
        .join('<br>')
      return `| \`${k}\` | \`${type}\` | ${v.default != null ? `\`'${v.default}'\`` : '-'} | ${desc} |`
    })
    .concat(
      Object.entries(spec.states ?? {}).map(
        ([k, s]) => `| \`${k}\` | \`boolean\` | \`false\` | ${cell(s.description)} |`,
      ),
    )
    .concat((spec.props ?? []).map(propRow))
  const section = (title, lines) => (lines?.length ? [`## ${title}`, '', ...lines.map(l => `- ${md(l)}`), ''] : [])
  return [
    ...section('사용 규칙', g.layout),
    ...section('접근성', g.a11y),
    propsTable(spec.propsHeading ?? 'Props', spec.propsColumns, rows),
  ].join('\n')
}

/* ---------- 쓰기 ---------- */

function replaceRegion(text, file, id, body, { open, close }) {
  const start = `${open} @generated:${id}`
  const end = `${open} @end:${id}${close}`
  const a = text.indexOf(start)
  const b = text.indexOf(end)
  if (a < 0 || b < 0) throw new Error(`${path.relative(ROOT, file)} 에 '${start}' ~ '${end}' 표시가 없습니다.`)
  const head = text.slice(0, text.indexOf('\n', a) + 1)
  return `${head}${body}\n${text.slice(text.lastIndexOf('\n', b) + 1)}`
}

const readText = file => (fs.existsSync(file) ? fs.readFileSync(file, 'utf-8').replaceAll('\r\n', '\n') : null)

// 파일 하나를 여러 스펙이 영역별로 나눠 고치므로(token.semantic.css), 결과를 파일별로 누적한다
const outputs = new Map()
const regionOf = (file, id, body, marks) =>
  outputs.set(file, replaceRegion(outputs.get(file) ?? readText(file) ?? '', file, id, body, marks))

async function generate(spec) {
  const k = kebab(spec.name)
  if (spec.variants) {
    const tsFile = path.join(ROOT, path.dirname(spec.source), `${spec.name}.gen.ts`)
    const ts = genVariantsTs(spec)
    outputs.set(tsFile, await prettier.format(ts, { ...(await prettier.resolveConfig(tsFile)), filepath: tsFile }))
  }
  if (spec.base)
    outputs.set(path.join(ROOT, `src/styles/token.components/token.components.${k}.css`), genComponentCss(spec))
  if (spec.tokens)
    regionOf(path.join(ROOT, 'src/styles/token.semantic.css'), spec.tokenRegion ?? k, genTokenRegion(spec), {
      open: '  /*',
      close: ' */',
    })
  if (spec.docs !== false) {
    const id = spec.docs ?? k
    const docFile = path.join(ROOT, `ui-docs-site/components/${id}.md`)
    const marks = { open: '<!--', close: ' -->' }
    regionOf(docFile, id, genDocsRegion(spec), marks)
    for (const t of spec.tables ?? [])
      regionOf(docFile, t.region, propsTable(t.heading, t.columns ?? spec.propsColumns, t.props.map(propRow)), marks)
  }
}

const specs = fs
  .readdirSync(SPECS_DIR)
  .filter(f => f.endsWith('.yaml'))
  .map(f => ({ ...YAML.parse(fs.readFileSync(path.join(SPECS_DIR, f), 'utf-8')), file: f }))
for (const spec of specs) await generate(spec)

const stale = []
for (const [file, content] of outputs) {
  if (readText(file) === content) continue
  if (CHECK) {
    stale.push(path.relative(ROOT, file))
    continue
  }
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
  console.log(`생성 ${path.relative(ROOT, file)}`)
}

if (stale.length) {
  console.error(
    `specs 와 다른 생성 파일이 있습니다. 'pnpm specs' 를 실행하세요:\n${stale.map(f => `  - ${f}`).join('\n')}`,
  )
  process.exit(1)
}
if (CHECK) console.log(`specs: 생성 파일이 모두 최신입니다. (스펙 ${specs.length}개)`)
