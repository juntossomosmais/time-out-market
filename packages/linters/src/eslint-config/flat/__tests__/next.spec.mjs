import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { jest } from '@jest/globals'
import { ESLint, Linter } from 'eslint'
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

  it('should leave unused variables to the TypeScript rule on .ts files in any block order', () => {
    // Blocks are spread by the project, so `javascript` can come after
    // `typescript`. The type-aware project service needs a tsconfig that does
    // not exist here.
    const messages = new Linter({ configType: 'flat' }).verify(
      'export function f(a: string): void\nexport function f(a: string) {}\nexport const g = (b: string) => 1\n',
      [
        ...blocks.typescript,
        ...blocks.javascript,
        {
          files: ['**/*.ts'],
          languageOptions: { parserOptions: { projectService: false } },
        },
      ],
      { filename: 'src/foo.ts' }
    )

    expect(ruleIds(messages)).toContain('@typescript-eslint/no-unused-vars')
    expect(ruleIds(messages)).not.toContain('no-unused-vars')
  })

  it('should keep the TypeScript-handled core rules off .ts files in any block order', () => {
    const verify = (configs) =>
      new Linter({ configType: 'flat' }).verify(
        'let t: NodeJS.Timeout | undefined\nexport function f(a: string): void\nexport function f(a: string) {}\nexport { t }\n',
        [
          ...configs,
          {
            files: ['**/*.ts'],
            languageOptions: { parserOptions: { projectService: false } },
          },
        ],
        { filename: 'src/foo.ts' }
      )

    ;[
      [...blocks.typescript, ...blocks.javascript],
      [...blocks.javascript, ...blocks.typescript],
    ].forEach((configs) => {
      const ids = ruleIds(verify(configs))

      expect(ids).not.toContain('no-undef')
      expect(ids).not.toContain('no-redeclare')
    })
  })

  it('should still run the TypeScript-handled core rules on .js files', () => {
    expect(
      ruleIds(lint('export const f = () => missing\n', 'src/foo.js'))
    ).toContain('no-undef')
  })

  // Older import-x releases ship `flatConfigs.typescript` without `plugins`.
  it('should register import-x in the typescript imports entry itself', () => {
    const entry = blocks.typescript.find(
      (config) => config.name === '@jsm/next/typescript/imports'
    )

    expect(Object.keys(entry.plugins)).toContain('import-x')
  })

  it('should lint .ts files with the typescript block alone', () => {
    const messages = new Linter({ configType: 'flat' }).verify(
      'export const a = 1\n',
      [
        ...blocks.typescript,
        {
          files: ['**/*.ts'],
          languageOptions: { parserOptions: { projectService: false } },
        },
      ],
      { filename: 'src/foo.ts' }
    )

    expect(messages.filter((message) => message.fatal)).toEqual([])
    expect(messages.map((message) => message.message).join()).not.toMatch(
      /Could not find plugin/
    )
  })

  it('should anchor the build output ignores to the project root', () => {
    const code = 'export const a = (b) => b == 1\n'
    const messagesFor = (filename) => lint(code, filename)

    expect(ruleIds(messagesFor('src/features/build/foo.js'))).toContain(
      'eqeqeq'
    )
    expect(ruleIds(messagesFor('src/out/foo.js'))).toContain('eqeqeq')
    expect(ruleIds(messagesFor('build/foo.js'))).not.toContain('eqeqeq')
    expect(ruleIds(messagesFor('.next/foo.js'))).not.toContain('eqeqeq')
  })

  it('should sort bare react-dom next to react, before other externals', () => {
    const messages = lint(
      "import { useState } from 'react'\n\nimport { createPortal } from 'react-dom'\n\nimport lodash from 'lodash'\n\nexport const a = [createPortal, useState, lodash]\n"
    )

    expect(ruleIds(messages)).not.toContain('import-x/order')
  })

  describe('type-aware linting', () => {
    let project

    beforeAll(() => {
      project = mkdtempSync(join(tmpdir(), 'next-preset-ts-'))
      mkdirSync(join(project, 'src'))
      writeFileSync(
        join(project, 'tsconfig.json'),
        JSON.stringify({
          compilerOptions: { strict: true, target: 'es2022', module: 'esnext' },
          include: ['src'],
        })
      )
      writeFileSync(
        join(project, 'src/a.ts'),
        'export const f = (list: number[], x: string) => x in list\n'
      )
      writeFileSync(
        join(project, 'vitest.config.mts'),
        'export default { test: {} }\n'
      )
    })

    afterAll(() => {
      rmSync(project, { recursive: true, force: true })
    })

    const lintProject = async (filename) => {
      const eslint = new ESLint({
        cwd: project,
        overrideConfigFile: true,
        overrideConfig: preset.map((entry) =>
          entry.languageOptions?.parserOptions?.projectService
            ? {
                ...entry,
                languageOptions: {
                  parserOptions: {
                    ...entry.languageOptions.parserOptions,
                    tsconfigRootDir: project,
                  },
                },
              }
            : entry
        ),
      })
      const [result] = await eslint.lintFiles([filename])

      return result.messages
    }

    it('should run the type-aware sonarjs rules on files in the tsconfig', async () => {
      expect(ruleIds(await lintProject('src/a.ts'))).toContain(
        'sonarjs/no-in-misuse'
      )
    })

    it('should lint root config files that sit outside the tsconfig', async () => {
      const messages = await lintProject('vitest.config.mts')

      expect(messages.filter((message) => message.fatal)).toEqual([])
    })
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

  describe('readReactVersion', () => {
    let dir
    let warn

    beforeEach(() => {
      dir = mkdtempSync(join(tmpdir(), 'next-preset-'))
      warn = jest.spyOn(process, 'emitWarning').mockImplementation(() => {})
    })

    afterEach(() => {
      warn.mockRestore()
      rmSync(dir, { recursive: true, force: true })
    })

    it('should read the version of the react installed in the project', () => {
      mkdirSync(join(dir, 'node_modules/react'), { recursive: true })
      writeFileSync(
        join(dir, 'node_modules/react/package.json'),
        JSON.stringify({ name: 'react', version: '18.3.1' })
      )

      expect(blocks.readReactVersion(dir)).toBe('18.3.1')
      expect(warn).not.toHaveBeenCalled()
    })

    it('should fall back to 19.0 and warn once when react is not installed', () => {
      expect(blocks.readReactVersion(dir)).toBe('19.0')
      expect(blocks.readReactVersion(dir)).toBe('19.0')
      expect(warn).toHaveBeenCalledTimes(1)
      expect(warn.mock.calls[0][0]).toMatch(/react/)
    })

    it('should rethrow errors other than a missing module', () => {
      // An invalid `cwd` makes `path.join` throw ERR_INVALID_ARG_TYPE.
      expect(() => blocks.readReactVersion(42)).toThrow(
        expect.objectContaining({ code: 'ERR_INVALID_ARG_TYPE' })
      )
    })
  })
})
