const fs = require('node:fs')
const path = require('node:path')

const ts = require('typescript')

const SRC = path.resolve(__dirname, '..')
const ENTRY_POINTS = [
  'commitlint.config.js',
  'eslint.config.js',
  'eslint.config.react.js',
  'prettier.config.js',
  'prettier.config.tailwind.js',
  'stylelint.config.js',
  'stylelint.config.scss.js',
  'stylelint.config.styled.js',
  'stylelint.config.tailwind.js',
  'eslint-config/flat/base.mjs',
  'eslint-config/flat/next.mjs',
  'eslint-config/flat/react.mjs',
]

const declarationOf = (entry) =>
  entry.endsWith('.mjs')
    ? entry.replace(/\.mjs$/, '.d.mts')
    : entry.replace(/\.js$/, '.d.ts')

describe('type declarations', () => {
  it.each(ENTRY_POINTS)('should ship a declaration next to %s', (entry) => {
    expect(fs.existsSync(path.join(SRC, declarationOf(entry)))).toBe(true)
  })

  it('should type-check a consumer requiring the config entry points', () => {
    const consumer = path.join(SRC, '__consumer__.ts')
    const source = [
      "import type { Config as PrettierConfig } from 'prettier'",
      "import type { Config as StylelintConfig } from 'stylelint'",
      "import prettierConfig = require('./prettier.config.tailwind.js')",
      "import stylelintConfig = require('./stylelint.config.tailwind.js')",
      'export const prettier: PrettierConfig = prettierConfig',
      'export const stylelint: StylelintConfig = stylelintConfig',
    ].join('\n')
    const options = {
      noEmit: true,
      strict: true,
      skipLibCheck: true,
      noImplicitAny: true,
      module: ts.ModuleKind.Node16,
      moduleResolution: ts.ModuleResolutionKind.Node16,
      types: ['node'],
    }
    const host = ts.createCompilerHost(options)
    const readFile = host.readFile.bind(host)
    const fileExists = host.fileExists.bind(host)

    host.fileExists = (file) => file === consumer || fileExists(file)
    host.readFile = (file) => (file === consumer ? source : readFile(file))
    const program = ts.createProgram([consumer], options, host)
    const messages = ts
      .getPreEmitDiagnostics(program)
      .map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'))

    expect(messages).toEqual([])
  })
})
