// Standalone on purpose: `stylelint.config.js` loads the design-token plugins,
// which need `@juntossomosmais/atomium-tokens`.
const TAILWIND_AT_RULES = [
  'apply',
  'config',
  'custom-variant',
  'plugin',
  'reference',
  'slot',
  'source',
  'theme',
  'utility',
  'variant',
]

// Standard at-rules whose prelude carries Tailwind syntax:
// `@import 'tailwindcss' source(...)`, `@media (width >= theme(--breakpoint-md))`.
const TAILWIND_PRELUDE_AT_RULES = [...TAILWIND_AT_RULES, 'import', 'media']

module.exports = {
  extends: ['stylelint-config-recommended'],
  plugins: ['stylelint-order'],
  rules: {
    'declaration-no-important': true,
    'order/order': ['custom-properties', 'declarations'],
    'order/properties-alphabetical-order': true,
    'no-descending-specificity': null,
    'at-rule-no-unknown': [true, { ignoreAtRules: TAILWIND_AT_RULES }],
    'at-rule-prelude-no-invalid': [
      true,
      { ignoreAtRules: TAILWIND_PRELUDE_AT_RULES },
    ],
    'nesting-selector-no-missing-scoping-root': [
      true,
      { ignoreAtRules: ['custom-variant', 'utility', 'variant'] },
    ],
    // `@media (width >= theme(--breakpoint-md))` is Tailwind, not a media query.
    'media-query-no-invalid': [true, { ignoreFunctions: ['theme', '--theme'] }],
    // Tailwind's functions are not CSS, so any value using one is skipped;
    // other values are still checked.
    'declaration-property-value-no-unknown': [
      true,
      {
        ignoreProperties: {
          '/.+/': [
            String.raw`/--(spacing|alpha|value|modifier|theme)\(/`,
            String.raw`/\btheme\(/`,
          ],
        },
      },
    ],
    // Tailwind's functions take bare custom properties: `--theme(--color-red-500)`.
    'custom-property-no-missing-var-function': null,
  },
}
