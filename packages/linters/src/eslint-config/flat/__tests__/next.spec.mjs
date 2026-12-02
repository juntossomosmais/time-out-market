import { Linter } from 'eslint'
import sonarjs from 'eslint-plugin-sonarjs'

import preset, * as blocks from '../next.mjs'

const BLOCK_NAMES = [
  'ignores',
  'javascript',
  'typescript',
  'imports',
  'react',
  'a11y',
  'next',
  'sonar',
  'naming',
  'hydration',
  'prettier',
]

// `.jsx` on purpose: `.tsx` goes through the type-aware parser, which needs a
// tsconfig that does not exist here.
const lint = (code, filename = 'src/components/foo.jsx') =>
  new Linter({ configType: 'flat' }).verify(code, preset, { filename })

const ruleIds = (messages) => messages.map((message) => message.ruleId)

describe('eslint-config/flat/next', () => {
  it('should export every block as a named array of named flat configs', () => {
    BLOCK_NAMES.forEach((blockName) => {
      const block = blocks[blockName]

      expect(Array.isArray(block)).toBe(true)
      expect(block.length).toBeGreaterThan(0)
      block.forEach((entry) => {
        expect(entry.name).toMatch(/^@jsm\/next\//)
      })
    })
  })

  it('should compose the default preset from the blocks, prettier last', () => {
    expect(preset).toEqual(BLOCK_NAMES.flatMap((name) => blocks[name]))
    expect(blocks.createNextConfig()).toEqual(preset)
    expect(preset.at(-1).name).toBe('@jsm/next/prettier')
  })

  it('should be accepted by the ESLint engine without a fatal error', () => {
    const messages = lint(
      'export const Foo = () => <main>hi</main>\n',
      'src/components/foo.jsx'
    )

    expect(messages.filter((message) => message.fatal)).toEqual([])
  })

  it('should keep the eslint recommended rules active', () => {
    expect(
      ruleIds(lint('export const isBad = (n) => n === NaN\n', 'src/foo.js'))
    ).toContain('use-isnan')
  })

  it('should set the react version so eslint-plugin-react does not detect it', () => {
    const [reactEntry] = blocks.react

    expect(reactEntry.settings.react.version).toMatch(/^\d+\.\d+/)
  })

  it('should ignore underscore-prefixed arguments and caught errors in JavaScript', () => {
    expect(
      ruleIds(
        lint(
          'export const f = (_req, res) => { try { return res } catch (_error) { return null } }\n',
          'src/foo.js'
        )
      )
    ).not.toContain('no-unused-vars')
  })

  it('should run the JSX rules on .js files too', () => {
    expect(
      ruleIds(
        lint('export const Foo = () => <img src="/a.png" />\n', 'src/foo.js')
      )
    ).toContain('jsx-a11y/alt-text')
  })

  it('should run the jsx-a11y recommended rules', () => {
    expect(
      ruleIds(lint('export const Foo = () => <img src="/a.png" />\n'))
    ).toContain('jsx-a11y/alt-text')
  })

  it('should flag the Sonar unicorn mirrors', () => {
    const messages = lint(
      'export const mark = (list, el) => {\n' +
        '  el.setAttribute("data-id", "1")\n' +
        '  return list.findIndex((item) => item === 1)\n' +
        '}\n',
      'src/foo.js'
    )

    expect(ruleIds(messages)).toEqual(
      expect.arrayContaining([
        'unicorn/prefer-array-index-of',
        'unicorn/dom-node-dataset',
      ])
    )
  })

  it('should allow suppressHydrationWarning only on <html>', () => {
    expect(
      ruleIds(
        lint('export const Foo = () => <div suppressHydrationWarning>a</div>\n')
      )
    ).toContain('no-restricted-syntax')
    expect(
      ruleIds(
        lint(
          'export const Foo = () => <html lang="pt" suppressHydrationWarning><body /></html>\n'
        )
      )
    ).not.toContain('no-restricted-syntax')
  })

  // The Tests-scope rules ship in recent sonarjs releases only, so the block
  // enables the ones the installed plugin has instead of failing to load.
  it('should scope the Sonar Tests rules to spec files, limited to the installed plugin', () => {
    const testsEntry = blocks.sonar.find(
      (entry) => entry.name === '@jsm/next/sonar/tests'
    )
    const expected = [
      'hooks-before-test-cases',
      'no-duplicate-test-title',
      'parameterized-tests',
      'prefer-specific-assertions',
    ]
      .filter((rule) => rule in sonarjs.rules)
      .map((rule) => `sonarjs/${rule}`)

    expect(testsEntry.files).toEqual(['**/*.spec.*', '**/*.test.*'])
    expect(Object.keys(testsEntry.rules)).toEqual(expected)
    expect(
      lint('export const a = 1\n', 'src/foo.spec.js').filter(
        (message) => message.fatal
      )
    ).toEqual([])
  })

  it('should keep the Sonar Main-scope rules off spec files', () => {
    const code = 'export const a = 1\n// TODO: remove\n'

    expect(ruleIds(lint(code, 'src/foo.js'))).toContain('sonarjs/todo-tag')
    expect(ruleIds(lint(code, 'src/foo.spec.js'))).not.toContain(
      'sonarjs/todo-tag'
    )
  })

  it('should require kebab-case file names under src', () => {
    expect(
      ruleIds(lint('export const a = 1\n', 'src/components/FooBar.js'))
    ).toContain('check-file/filename-naming-convention')
    expect(
      ruleIds(lint('export const a = 1\n', 'src/app/(shop)/[id]/page.js'))
    ).not.toContain('check-file/folder-naming-convention')
  })

  it('should not carry the old react style rules', () => {
    const [reactEntry] = blocks.react

    expect(reactEntry.rules['react/jsx-boolean-value']).toBeUndefined()
    expect(reactEntry.rules['react/jsx-uses-react']).not.toBe(1)
  })
})
