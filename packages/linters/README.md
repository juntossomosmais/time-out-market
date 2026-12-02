<div align="center">
  <h1>Time Out Market - Linters</h1>
  <p>
    <a href="https://github.com/juntossomosmais/time-out-market/releases">
      <img src="https://img.shields.io/github/package-json/v/juntossomosmais/time-out-market?filename=packages%2Flinters%2Fpackage.json" alt="version">
    </a>
    <img
      alt="Quality Gate"
      src="https://sonarcloud.io/api/project_badges/measure?project=juntossomosmais_time-out-market-linters&metric=alert_status&token=c9d6442485c01c9643b62d84f45a1491dd0d21b1"
    />
    <img
      alt="Coverage"
      src="https://sonarcloud.io/api/project_badges/measure?project=juntossomosmais_time-out-market-linters&metric=coverage&token=c9d6442485c01c9643b62d84f45a1491dd0d21b1"
    />
  </p>
  <br />
</div>

> Set of linters configs to be used in our JavaScript projects.

All linters configs are based on our [Front-end Guideline](https://github.com/juntossomosmais/frontend-guideline)

## Shared linters

<!-- TOC -->
- [Next.js App Router projects](#nextjs-app-router-projects)
- [Commitlint](#commitlint)
- [Prettier](#prettier)
- [ESLint](#eslint)
  - [React](#react)
- [Stylelint](#stylelint)
  - [CSS](#css)
  - [SCSS](#scss)
  - [Styled Components](#styled-components)
<!-- /TOC -->

## Next.js App Router projects

A preset for Next.js App Router projects with TypeScript and Tailwind CSS v4. Its Stylelint config does not load the Atomium design-token plugins. It needs `eslint-plugin-react-hooks` 7+, `eslint-plugin-react` 7.35+ (the first with `configs.flat`), `prettier-plugin-tailwindcss` 0.6.9+ (the first with `tailwindStylesheet`) and `eslint-plugin-sonarjs` 4.2+ (older sonarjs releases skip its test rules).

```bash
npm i -D @juntossomosmais/linters eslint @eslint/js globals typescript-eslint eslint-config-prettier eslint-plugin-import-x eslint-import-resolver-typescript eslint-plugin-sonarjs eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-jsx-a11y @next/eslint-plugin-next eslint-plugin-unicorn eslint-plugin-check-file prettier prettier-plugin-tailwindcss stylelint stylelint-config-recommended stylelint-order
```

```js
// eslint.config.mjs
import preset from '@juntossomosmais/linters/eslint-config/flat/next.mjs'

export default [
  ...preset,
  // Your project blocks here
]
```

```js
// .prettierrc.js
module.exports = {
  ...require('@juntossomosmais/linters/prettier.config.tailwind.js'),
  tailwindStylesheet: './src/styles/globals.css',
}
```

```json
// .stylelintrc.json
{ "extends": ["@juntossomosmais/linters/stylelint.config.tailwind.js"] }
```

The ESLint preset is made of blocks, each exported as an array: `ignores`, `javascript`, `typescript`, `imports`, `react`, `a11y`, `next`, `sonar`, `naming`, `hydration` and `prettier` (keep it last). Compose them instead of the default export to leave one out:

```js
import {
  createNextConfig,
  HYDRATION_RESTRICTED_SYNTAX,
} from '@juntossomosmais/linters/eslint-config/flat/next.mjs'

export default [
  ...createNextConfig(),
  {
    // `no-restricted-syntax` does not merge across blocks: spread the preset's selectors
    files: ['**/*.tsx'],
    rules: {
      'no-restricted-syntax': ['error', ...HYDRATION_RESTRICTED_SYNTAX, /* yours */],
    },
  },
]
```

The `sonar` block runs `eslint-plugin-sonarjs` the way SonarQube does (its test rules on `*.spec.*`/`*.test.*` files only) plus the SonarQube rules S7753 and S7761, which SonarQube runs through `eslint-plugin-unicorn`. The `naming` block requires kebab-case file and folder names under `src`, with Next.js segment syntax allowed under `src/app`.

## Installation

First you need to install peer dependencies:

```bash
npm i -D @commitlint/cli @commitlint/config-conventional prettier postcss stylelint stylelint-config-recommended stylelint-order eslint eslint-import-resolver-typescript eslint-import-resolver-babel-plugin-root-import eslint-plugin-import eslint-plugin-sonarjs @typescript-eslint/eslint-plugin @typescript-eslint/parser

npm i @juntossomosmais/atomium-tokens

# If you are using ESLint Flat config:
npm i -D @eslint/js globals eslint-plugin-import-x eslint-plugin-react eslint-plugin-react-hooks eslint-config-prettier typescript-eslint
```

> **Upgrading from a previous version?** Replace `eslint-plugin-import` with `eslint-plugin-import-x` and rename any `import/order` rule overrides in your local config to `import-x/order`.

Then install the linters package:

```bash
npm i -D @juntossomosmais/linters
```

## Usage

### Commitlint

Create a [`commitlint`](https://commitlint.js.org/) file in the root of your project with the following content:

```js
module.exports = {
  extends: ['@juntossomosmais/linters/commitlint.config.js'],
}
```

### Prettier

Create a [`prettier`](https://prettier.io/) file in the root of your project with the following content:

```js
module.exports = {
  ...require('@juntossomosmais/linters/prettier.config.js'),
  // Your custom config here
}
```

### ESLint Legacy (.eslintrc)

Create a [`eslint`](https://eslint.org/) file in the root of your project with the following content:

```js
const baseConfig = require('@juntossomosmais/linters/eslint.config.js')

module.exports = {
  ...baseConfig,
  rules: {
    ...baseConfig.rules,
    // Your custom rules here
  },
  // Your another custom config here
}
```

If you are using custom groups of `import/order` rules, you can use the following configs example:

```js
const baseConfig = require('@juntossomosmais/linters/eslint.config.js')

module.exports = {
  ...baseConfig,
  rules: {
    ...baseConfig.rules,
    'import/order': [
      'error',
      {
        ...baseConfig.rules['import/order'][1],
        pathGroups: [
          {
            pattern: 'react',
            group: 'builtin',
            position: 'before',
          },
          {
            pattern: '~/**',
            group: 'internal',
          },
        ]
      },
    ],
  },
  // Your another custom config here
}
```

#### ESLint Flat Config (v9+)

For projects using ESLint v9 or later with the new Flat config format, create an `eslint.config.mjs` file in the root of your project with the following content:

```js
import config from '@juntossomosmais/linters/eslint-config/flat/base.mjs'

export default [
  ...config,
  {
    // Your custom rules here
  }
]
```

If you are using custom groups of `import-x/order` rules with Flat config, you can use the following configs example:

```js
import config from '@juntossomosmais/linters/eslint-config/flat/base.mjs'

const importsConfig = config.find(config => config.name === '@jsm/eslint-config/imports')

export default [
  ...config,
  {
    rules: {
      'import-x/order': [
        'error',
        {
          ...importsConfig.rules['import-x/order'][1],
          groups: ['builtin', 'external', 'internal', 'parent'],
          'newlines-between': 'always',
          pathGroups: [
            {
              pattern: 'react',
              group: 'external',
              position: 'before',
            },
            {
              group: 'internal',
              pattern: '~/**',
            },
          ],
        },
      ],
    },
  },
  // Your another custom config here
]
```

#### React

Install the following peer dependencies:

```bash
npm i -D eslint-plugin-react eslint-plugin-react-hooks
```

Create a [`eslint`](https://eslint.org/) file in the root of your project with the following content:

```js
const baseConfig = require('@juntossomosmais/linters/eslint.config.react.js')

module.exports = {
  ...baseConfig,
  rules: {
    ...baseConfig.rules,
    // Your custom rules here
  },
  // Your another custom config here
}
```

For React with Flat config, create an `eslint.config.mjs` file with:

```js
import baseConfig from '@juntossomosmais/linters/eslint-config/flat/react.mjs'

export default [
  ...baseConfig,
  {
    // Your custom rules here
  }
]
```

### Stylelint

#### CSS

Create a [`stylelint`](https://stylelint.io/) file in the root of your project with the following content:

```js
module.exports = {
  ...require('@juntossomosmais/linters/stylelint.config.js'),
}
```

#### SCSS

Install the following peer dependencies:

```bash
npm i -D postcss-scss stylelint-config-standard-scss
```

Create a [`stylelint`](https://stylelint.io/) file in the root of your project with the following content:

```js
module.exports = {
  ...require('@juntossomosmais/linters/stylelint.config.scss.js'),
}
```

#### Styled Components

Install the following peer dependencies:

```bash
npm i -D postcss-styled-syntax
```

Create a [`stylelint`](https://stylelint.io/) file in the root of your project with the following content:

```js
module.exports = {
  ...require('@juntossomosmais/linters/stylelint.config.styled.js'),
}
```

If you use VSCode, make sure you have installed the extension [vscode-stylelint](https://marketplace.visualstudio.com/items?itemName=stylelint.vscode-stylelint) and add the following configuration in your settings.json file:

```json
"stylelint.validate": ["postcss", "javascript"]
```

