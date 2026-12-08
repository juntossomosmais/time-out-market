const stylelintModule = require('stylelint')
// stylelint is ESM-only: Jest's CJS interop exposes the API under `default`,
// while Node's require(esm) unwraps it via the `module.exports` marker
const stylelint = stylelintModule.default ?? stylelintModule

const config = require('../../stylelint.config.tailwind')

const tailwindCss = `
@import 'tailwindcss';
@source '../components';
@plugin '@tailwindcss/typography';
@custom-variant dark (&:where([data-theme='dark'], [data-theme='dark'] *));

@theme {
  --color-brand: oklch(0.6 0.2 40);
}

@utility content-auto {
  content-visibility: auto;
}

@variant hover {
  .card {
    color: red;
  }
}

.card {
  @apply rounded-md;

  background-color: theme(colors.red.500);
  color: --theme(--color-brand);
  margin: --spacing(4);
}
`

const lint = async (code) => {
  const result = await stylelint.lint({ code, config })

  return result.results[0].warnings.map((warning) => warning.rule)
}

describe('stylelint.config.tailwind', () => {
  it('should not load the design-token plugins', () => {
    expect(config.plugins).toEqual(['stylelint-order'])
  })

  it('should accept the Tailwind v4 at-rules and functions', async () => {
    expect(await lint(tailwindCss)).toEqual([])
  })

  it('should accept Tailwind syntax in @import and @media preludes', async () => {
    expect(
      await lint(
        "@import 'tailwindcss' source('../src');\n@import 'tailwindcss' prefix(tw);\n@media (width >= theme(--breakpoint-md)) {\n  .a {\n    color: red;\n  }\n}\n"
      )
    ).toEqual([])
  })

  it('should still flag unknown properties, values and v3 at-rules', async () => {
    expect(
      await lint('@tailwind base;\n.a {\n  colr: red;\n  margin: 4pz;\n}\n')
    ).toEqual(
      expect.arrayContaining([
        'at-rule-no-unknown',
        'property-no-unknown',
        'declaration-property-value-no-unknown',
      ])
    )
  })

  it('should keep declarations in alphabetical order', async () => {
    expect(await lint('.a {\n  margin: 0;\n  color: red;\n}\n')).toContain(
      'order/properties-alphabetical-order'
    )
  })

  it('should flag !important', async () => {
    expect(await lint('.a {\n  color: red !important;\n}\n')).toContain(
      'declaration-no-important'
    )
  })
})
