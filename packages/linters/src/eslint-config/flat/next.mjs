import { createRequire } from 'node:module'
import { join } from 'node:path'

import js from '@eslint/js'
import nextPlugin from '@next/eslint-plugin-next'
import eslintConfigPrettier from 'eslint-config-prettier'
import checkFile from 'eslint-plugin-check-file'
import importX from 'eslint-plugin-import-x'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import reactPlugin from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import sonarjs from 'eslint-plugin-sonarjs'
import unicorn from 'eslint-plugin-unicorn'
import globals from 'globals'
import tseslint from 'typescript-eslint'

// Preset for Next.js App Router projects. Every block is an array of named
// flat configs, so a project spreads the ones it wants (`...react`) instead of
// looking a block up by name. The default export composes all of them.

const TS_FILES = ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts']
const JSX_FILES = ['**/*.js', '**/*.jsx', '**/*.tsx']
const JS_FILES = ['**/*.js', '**/*.jsx', '**/*.mjs', '**/*.cjs']
const TEST_FILES = ['**/*.spec.*', '**/*.test.*']
// Core rules that typescript-eslint's `eslint-recommended` turns off because
// the compiler already covers them. They live in a JS-only entry, so the
// result does not depend on the order a project spreads the blocks in.
const TS_HANDLED_RULES = new Set(
  Object.entries(tseslint.configs.eslintRecommended.rules)
    .filter(([, setting]) => setting === 'off')
    .map(([rule]) => rule)
)
const JS_ONLY_RULES = Object.fromEntries(
  Object.entries(js.configs.recommended.rules).filter(([rule]) =>
    TS_HANDLED_RULES.has(rule)
  )
)
const UNUSED_VARS_OPTIONS = {
  argsIgnorePattern: '^_',
  caughtErrorsIgnorePattern: '^_',
  ignoreRestSiblings: true,
}

// eslint-plugin-react's `version: 'detect'` throws under ESLint 10, so the
// version is read from the project's own `react` (ESLint runs from its root).
// Only a missing `react` falls back, with a one-time warning per directory; any other error
// (a corrupt `package.json`, for one) surfaces.
const FALLBACK_REACT_VERSION = '19.0'
const warnedCwds = new Set()

export const readReactVersion = (cwd = process.cwd()) => {
  try {
    return createRequire(join(cwd, 'package.json'))('react/package.json')
      .version
  } catch (error) {
    if (error?.code !== 'MODULE_NOT_FOUND') throw error

    if (!warnedCwds.has(cwd)) {
      warnedCwds.add(cwd)
      process.emitWarning(
        `@jsm/next: could not resolve "react" from ${cwd}; assuming React ${FALLBACK_REACT_VERSION}. Run ESLint from the project root.`
      )
    }

    return FALLBACK_REACT_VERSION
  }
}

/** @type {Array<import('eslint').Linter.Config>} */
export const ignores = [
  {
    name: '@jsm/next/ignores',
    ignores: [
      '**/node_modules/**',
      '**/coverage/**',
      // Anchored to the root: `src/features/build/` is source, not output.
      'dist/**',
      '.next/**',
      'out/**',
      'build/**',
      '**/next-env.d.ts',
    ],
  },
]

/** @type {Array<import('eslint').Linter.Config>} */
export const javascript = [
  {
    name: '@jsm/next/javascript',
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      ...js.configs.recommended.rules,
      eqeqeq: 'error',
      'no-console': 'error',
      'no-unused-vars': 'off',
      ...Object.fromEntries(
        Object.keys(JS_ONLY_RULES).map((rule) => [rule, 'off'])
      ),
    },
  },
  {
    name: '@jsm/next/javascript/js-only',
    files: JS_FILES,
    rules: {
      ...JS_ONLY_RULES,
      'no-unused-vars': ['error', UNUSED_VARS_OPTIONS],
    },
  },
]

/** @type {Array<import('eslint').Linter.Config>} */
export const typescript = [
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    name: `@jsm/next/typescript/${config.name.split('/').at(-1)}`,
    files: TS_FILES,
  })),
  {
    ...importX.flatConfigs.typescript,
    name: '@jsm/next/typescript/imports',
    plugins: { 'import-x': importX },
    files: TS_FILES,
  },
  {
    name: '@jsm/next/typescript',
    files: TS_FILES,
    languageOptions: {
      parserOptions: {
        // Type-aware rules of `sonarjs` recommended need the program. Root
        // config files sit outside the tsconfig, so they get the default project.
        projectService: {
          allowDefaultProject: ['*.config.ts', '*.config.mts', '*.config.cts'],
        },
        // The preset expects ESLint to run from the project root.
        tsconfigRootDir: process.cwd(),
      },
    },
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', UNUSED_VARS_OPTIONS],
    },
  },
]

/** @type {Array<import('eslint').Linter.Config>} */
export const imports = [
  {
    name: '@jsm/next/imports',
    plugins: { 'import-x': importX },
    rules: {
      'import-x/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          pathGroups: [
            { pattern: 'react', group: 'external', position: 'before' },
            { pattern: 'react-dom', group: 'external', position: 'before' },
            { pattern: 'react-dom/**', group: 'external', position: 'before' },
            { pattern: 'next', group: 'external', position: 'before' },
            { pattern: 'next/**', group: 'external', position: 'before' },
            { pattern: '@/**', group: 'internal' },
            { pattern: '~/**', group: 'internal' },
          ],
          pathGroupsExcludedImportTypes: ['react', 'next'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
    },
  },
]

/** @type {Array<import('eslint').Linter.Config>} */
export const react = [
  {
    name: '@jsm/next/react',
    plugins: { react: reactPlugin, 'react-hooks': reactHooks },
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: readReactVersion() } },
    rules: {
      ...reactPlugin.configs.flat.recommended.rules,
      ...reactPlugin.configs.flat['jsx-runtime'].rules,
      ...reactHooks.configs.flat.recommended.rules,
      'react/display-name': 'off',
      'react/prop-types': 'off',
      'react/no-unescaped-entities': 'off',
    },
  },
]

/** @type {Array<import('eslint').Linter.Config>} */
export const a11y = [
  {
    ...jsxA11y.flatConfigs.recommended,
    name: '@jsm/next/a11y',
    files: JSX_FILES,
  },
]

/** @type {Array<import('eslint').Linter.Config>} */
export const next = [
  { ...nextPlugin.configs['core-web-vitals'], name: '@jsm/next/next' },
]

// sonarjs `recommended`, scoped the way Sonar runs it: its Main rules on
// sources, its Tests rules on spec files. Plus the Sonar rules that SonarJS
// runs through other plugins and that the sonarjs plugin does not ship.
/** @type {Array<import('eslint').Linter.Config>} */
export const sonar = [
  {
    ...sonarjs.configs.recommended,
    name: '@jsm/next/sonar',
    ignores: TEST_FILES,
  },
  {
    name: '@jsm/next/sonar/tests',
    files: TEST_FILES,
    plugins: { sonarjs },
    // S8782, S8754, S5976, S5906. Older sonarjs releases lack some of them.
    rules: Object.fromEntries(
      [
        'hooks-before-test-cases',
        'no-duplicate-test-title',
        'parameterized-tests',
        'prefer-specific-assertions',
      ]
        .filter((rule) => rule in sonarjs.rules)
        .map((rule) => [`sonarjs/${rule}`, 'error'])
    ),
  },
  {
    name: '@jsm/next/sonar/unicorn',
    ignores: TEST_FILES,
    plugins: { unicorn },
    // S7753, S7761
    rules: {
      'unicorn/prefer-array-index-of': 'error',
      'unicorn/dom-node-dataset': 'error',
    },
  },
]

// Kebab-case files and folders under `src`. Folders under `src/app` also
// accept Next's segment syntax: `(group)`, `[param]`, `@slot`, `_private`.
// Assumes the `src/` layout: a project without a `src` folder gets no naming checks.
/** @type {Array<import('eslint').Linter.Config>} */
export const naming = [
  {
    name: '@jsm/next/naming',
    files: ['src/**/*'],
    plugins: { 'check-file': checkFile },
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        { '**/*.{ts,tsx,js,jsx,css}': 'KEBAB_CASE' },
        { ignoreMiddleExtensions: true },
      ],
      'check-file/folder-naming-convention': [
        'error',
        {
          'src/app/**/': 'NEXT_JS_APP_ROUTER_CASE',
          // `!(app)` also skips names starting with `app`, hence the second entry.
          'src/!(app)/**/': 'KEBAB_CASE',
          'src/@(app?*)/**/': 'KEBAB_CASE',
        },
        { ignoreWords: ['__tests__', '__mocks__'] },
      ],
    },
  },
]

// `no-restricted-syntax` does not merge across blocks: a project adding its
// own selectors spreads this list into its rule.
export const HYDRATION_RESTRICTED_SYNTAX = [
  {
    selector:
      "JSXOpeningElement[name.name!='html'] > JSXAttribute[name.name='suppressHydrationWarning']",
    message:
      'suppressHydrationWarning hides a server/client mismatch instead of fixing it. Make the render identical on both sides; it is allowed only on the root <html> element.',
  },
]

/** @type {Array<import('eslint').Linter.Config>} */
export const hydration = [
  {
    name: '@jsm/next/hydration',
    files: JSX_FILES,
    rules: {
      'no-restricted-syntax': ['error', ...HYDRATION_RESTRICTED_SYNTAX],
    },
  },
]

/** @type {Array<import('eslint').Linter.Config>} */
export const prettier = [
  { ...eslintConfigPrettier, name: '@jsm/next/prettier' },
]

/** @returns {Array<import('eslint').Linter.Config>} */
export const createNextConfig = () => [
  ...ignores,
  ...javascript,
  ...typescript,
  ...imports,
  ...react,
  ...a11y,
  ...next,
  ...sonar,
  ...naming,
  ...hydration,
  ...prettier,
]

export default createNextConfig()
