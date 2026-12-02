# Changelog

## [0.26.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.25.3...linters-v0.26.0) (2026-12-02)


### ⚠ Upgrade note

* **linters:** the flat `base.mjs` (and `react.mjs`, which extends it) now applies every `js.configs.recommended` rule, which an override had been dropping. Projects may see new core-rule errors on upgrade, for example `no-unused-vars` (JavaScript files), `preserve-caught-error`, `no-useless-assignment`, `no-empty-pattern`, `no-undef`, `no-control-regex`, `no-empty`, `no-case-declarations` and `no-unsafe-finally`. On TypeScript and Vue files the core rules that typescript-eslint replaces stay off, and its `eslint-recommended` adds `no-var`, `prefer-rest-params` and `prefer-spread`.


### Features

* **linters:** add a preset for next.js app router projects ([16b8374](https://github.com/juntossomosmais/time-out-market/commit/16b8374))


### Bug Fixes

* **linters:** apply the eslint recommended rules in the flat base config ([8b7c953](https://github.com/juntossomosmais/time-out-market/commit/8b7c953))

## [0.25.3](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.25.2...linters-v0.25.3) (2026-09-09)


### Bug Fixes

* **linters:** merge recommended react and hooks rules in the flat config ([#363](https://github.com/juntossomosmais/time-out-market/issues/363)) ([81d1fb5](https://github.com/juntossomosmais/time-out-market/commit/81d1fb513deae3136d2eb3a305aee40291b40b1b))

## [0.25.2](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.25.1...linters-v0.25.2) (2026-05-28)


### Bug Fixes

* **linters:** make flat react config work with eslint v10 consumers ([#353](https://github.com/juntossomosmais/time-out-market/issues/353)) ([475c108](https://github.com/juntossomosmais/time-out-market/commit/475c1083d5b8913917e810c17cc9749475ac4444))

## [0.25.1](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.25.0...linters-v0.25.1) (2026-05-28)


### Bug Fixes

* **linters:** use eslint-plugin-import-x on flat config ([#351](https://github.com/juntossomosmais/time-out-market/issues/351)) ([71097fa](https://github.com/juntossomosmais/time-out-market/commit/71097fa35e84d1936e8d6861e42ae3139b73c637))

## [0.25.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.24.0...linters-v0.25.0) (2026-05-28)


### Features

* **linters:** add fixable in use-tokens, use-zindex rule ([#336](https://github.com/juntossomosmais/time-out-market/issues/336)) ([0969221](https://github.com/juntossomosmais/time-out-market/commit/0969221102025ba2adf774440794e63248ac8a0a))
* **linters:** adopt eslint v10 with flat config self-lint ([#346](https://github.com/juntossomosmais/time-out-market/issues/346)) ([ecf51ed](https://github.com/juntossomosmais/time-out-market/commit/ecf51ed95490433df42acacd02cb9cabb725f25e))


### Bug Fixes

* **linters:** resolve code smells and lift coverage ([#348](https://github.com/juntossomosmais/time-out-market/issues/348)) ([b8e31f4](https://github.com/juntossomosmais/time-out-market/commit/b8e31f488b372def7faf5801f2f1ab444ce93b2c))

## [0.24.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.23.0...linters-v0.24.0) (2025-04-15)


### Features

* **eslint:** adopt eslint v9 flat config ([#309](https://github.com/juntossomosmais/time-out-market/issues/309)) ([2232be3](https://github.com/juntossomosmais/time-out-market/commit/2232be31998c5c9cb9b67cb00f0d6c8feb56bbfc))

## [0.23.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.22.0...linters-v0.23.0) (2025-04-04)


### Features

* **linters:** enabling scss-specific at-rule validation ([9d0e8a4](https://github.com/juntossomosmais/time-out-market/commit/9d0e8a4ed1a86fae0b867d7883cbbb6639b09d16))

## [0.22.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.21.0...linters-v0.22.0) (2024-09-16)


### Features

* **linters:** use null for at rule no unknown in scss ([#240](https://github.com/juntossomosmais/time-out-market/issues/240)) ([b723dce](https://github.com/juntossomosmais/time-out-market/commit/b723dced511f99543e2cb859f63dd0e60c0e3f00))

## [0.21.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.20.0...linters-v0.21.0) (2024-08-01)


### Features

* **linters:** add no undef rule to break ([#223](https://github.com/juntossomosmais/time-out-market/issues/223)) ([3b926af](https://github.com/juntossomosmais/time-out-market/commit/3b926afa201305b99be219fdbf8f4a45306ee36c))

## [0.20.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.19.0...linters-v0.20.0) (2024-07-11)


### Features

* **linters:** add rule to object-curly-spacing ([#208](https://github.com/juntossomosmais/time-out-market/issues/208)) ([dd24db5](https://github.com/juntossomosmais/time-out-market/commit/dd24db5c8056b1f9bf63208f730061d927a98c8a))

## [0.19.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.18.1...linters-v0.19.0) (2024-06-05)


### Features

* **deps:** bump dependencies and add the correct version for each dependency  ([#196](https://github.com/juntossomosmais/time-out-market/issues/196)) ([48cc569](https://github.com/juntossomosmais/time-out-market/commit/48cc569b5c989712cfb2b1b7dafba139895f724f))

#### Breaking Changes

- We need to update `eslint-plugin-sonarjs` to version > `1.x.x` to keep the compatibility with the other dependencies.

## [0.18.1](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.18.0...linters-v0.18.1) (2024-04-16)

### Bug Fixes

* **linters:** remove deprecated rule ([1cd9e5b](https://github.com/juntossomosmais/time-out-market/commit/1cd9e5bf0c4d95d06491be52d8187ea5f07e29cc))

## [0.18.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.17.1...linters-v0.18.0) (2024-01-23)


### Features

* **linters:** enable es2021 to lint ([#104](https://github.com/juntossomosmais/time-out-market/issues/104)) ([3b2721d](https://github.com/juntossomosmais/time-out-market/commit/3b2721da34fc7518061b0b79e855a8107ecd47dc))

## [0.17.1](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.17.0...linters-v0.17.1) (2023-11-16)


### Bug Fixes

* update linters config ([#88](https://github.com/juntossomosmais/time-out-market/issues/88)) ([160cfaf](https://github.com/juntossomosmais/time-out-market/commit/160cfaf87baf262b79fca4be0f26ef209522a360))

## [0.17.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.16.0...linters-v0.17.0) (2023-11-01)


### Features

* **linters:** add `jsx-boolean-value` in `eslint.config.react` ([#76](https://github.com/juntossomosmais/time-out-market/issues/76)) ([6a1a745](https://github.com/juntossomosmais/time-out-market/commit/6a1a745aee3e9d994d7577d37e8d85ebe06baf8e))
* **linters:** add rules to jsx to react lint ([#74](https://github.com/juntossomosmais/time-out-market/issues/74)) ([1706cfc](https://github.com/juntossomosmais/time-out-market/commit/1706cfc5b4c63f49ff49b7b7395209a3344d0a7c))

## [0.16.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.15.0...linters-v0.16.0) (2023-10-11)


### Features

* **linters:** disable media-query-no-invalid ([#71](https://github.com/juntossomosmais/time-out-market/issues/71)) ([2aa8d76](https://github.com/juntossomosmais/time-out-market/commit/2aa8d762ab977001a78d7c03cdd3beb1d50a020e))

## [0.15.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.14.0...linters-v0.15.0) (2023-10-03)


### Features

* **linters:** add padding-line-between-statements ([#68](https://github.com/juntossomosmais/time-out-market/issues/68)) ([cbb218e](https://github.com/juntossomosmais/time-out-market/commit/cbb218e7ca03c5e8d79a0845d1df2deac1ba2cdb))

## [0.14.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.13.0...linters-v0.14.0) (2023-10-02)


### Features

* **linters:** disable react/no-unescaped-entities ([2525214](https://github.com/juntossomosmais/time-out-market/commit/252521475ecc6bc960447ccdcdfd99b689cb7f4c))
* **linters:** remove revert option from commit list ([#55](https://github.com/juntossomosmais/time-out-market/issues/55)) ([c4cd1fe](https://github.com/juntossomosmais/time-out-market/commit/c4cd1fe415b72813136a113bda0e23894aa69d78))


### Bug Fixes

* **linters:** remove duplicated rule ([dbe5519](https://github.com/juntossomosmais/time-out-market/commit/dbe55191a2617dcb541a05d3828ae5ff7a2066cd))

## [0.13.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.12.0...linters-v0.13.0) (2023-09-28)


### Features

* **linters:** improve configs from import/order ([e72ecd3](https://github.com/juntossomosmais/time-out-market/commit/e72ecd3f7c784fe5e32be2733f8da2bf5566ef62))

## [0.12.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.11.0...linters-v0.12.0) (2023-09-27)


### Features

* **linters:** add configs to eslint ([#51](https://github.com/juntossomosmais/time-out-market/issues/51)) ([0fc72f9](https://github.com/juntossomosmais/time-out-market/commit/0fc72f97344fc0cf72b7c051261d29952c7b86a7))

## [0.11.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.10.0...linters-v0.11.0) (2023-09-25)


### Features

* **linters:** add rule to ensure commit messages are always lower-case ([#50](https://github.com/juntossomosmais/time-out-market/issues/50)) ([0a2ce75](https://github.com/juntossomosmais/time-out-market/commit/0a2ce75bd1300b2217c25e32ca78ec9196c414c6))

## [0.10.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.9.0...linters-v0.10.0) (2023-09-15)


### Features

* **linters:** add stylelint new rules from frontend-guideline ([#48](https://github.com/juntossomosmais/time-out-market/issues/48)) ([6c81be0](https://github.com/juntossomosmais/time-out-market/commit/6c81be0b7b048edce89c261ab775066d5eb13010))

## [0.9.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.8.0...linters-v0.9.0) (2023-09-05)


### Features

* **linters:** replace jsxBracketSameLine option with bracketSameLine option ([9b3d088](https://github.com/juntossomosmais/time-out-market/commit/9b3d08810b320b5b6b382b046bf34cb13f599801))

## [0.8.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.7.0...linters-v0.8.0) (2023-09-05)


### Features

* **linters:** use postcss-styled-syntax as customSyntax of stylelint ([15cf13f](https://github.com/juntossomosmais/time-out-market/commit/15cf13ffaa3f6876064ece71e7d2b8fad666c798))

## [0.7.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.6.0...linters-v0.7.0) (2023-09-05)


### Features

* **linters:** remove no-descending-specificity ([352bf62](https://github.com/juntossomosmais/time-out-market/commit/352bf628b8cef7a8b2d80575fea659c72a3fd6a0))

## [0.6.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.5.0...linters-v0.6.0) (2023-09-05)


### Features

* **linter:** add jsx configs to prettier ([e23a7d1](https://github.com/juntossomosmais/time-out-market/commit/e23a7d1b95045eda04746d2db30839ff99205937))

## [0.5.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.4.0...linters-v0.5.0) (2023-09-04)


### Features

* **linters:** add stylelint to scss and styled-components ([#41](https://github.com/juntossomosmais/time-out-market/issues/41)) ([b928012](https://github.com/juntossomosmais/time-out-market/commit/b9280122551733a23229cb6536dbf16694ce49e6))

## [0.4.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.3.0...linters-v0.4.0) (2023-08-04)


### Features

* **linters:** add peerDependencies ([fa0f991](https://github.com/juntossomosmais/time-out-market/commit/fa0f99158623d2e864fd5260bcbfa8e29eb8ed39))

## [0.3.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.2.0...linters-v0.3.0) (2023-08-04)


### Features

* **linters:** add basic config to stylelint ([#15](https://github.com/juntossomosmais/time-out-market/issues/15)) ([3bbc323](https://github.com/juntossomosmais/time-out-market/commit/3bbc323cceb3a4006a61926dadcc8b1935dc0549))
* **linters:** add plugin to use letter-spacing with font ([#12](https://github.com/juntossomosmais/time-out-market/issues/12)) ([9b0c287](https://github.com/juntossomosmais/time-out-market/commit/9b0c28782e052ac61fa875b67452dcc43792e974))
* **linters:** add plugin to use tokens  ([#11](https://github.com/juntossomosmais/time-out-market/issues/11)) ([eb2ccec](https://github.com/juntossomosmais/time-out-market/commit/eb2ccec8a8697d55a4efe19b62383cccfcc002ac))
* **linters:** add plugin to use tokens to zindex ([#13](https://github.com/juntossomosmais/time-out-market/issues/13)) ([360f035](https://github.com/juntossomosmais/time-out-market/commit/360f035831fcf6353a9a1d17bc7aab2afcd3169e))


## [0.2.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v0.1.0...linters-v0.2.0) (2023-07-24)


### Features

* **prettier:** add shared configs ([#9](https://github.com/juntossomosmais/time-out-market/issues/9)) ([d71f7fd](https://github.com/juntossomosmais/time-out-market/commit/d71f7fd42ed65c9ebd9676923fece57a5b4fee17))

## [0.1.0](https://github.com/juntossomosmais/time-out-market/compare/linters-v1.0.0...linters-v1.1.0) (2023-07-21)


### Features

* **linters:** add commitlint ([f061f2d](https://github.com/juntossomosmais/time-out-market/commit/f061f2d07dadab68e563b53975b91d2b99f2e8d6))
