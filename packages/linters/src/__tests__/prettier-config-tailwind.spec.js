const base = require('../prettier.config')
const tailwind = require('../prettier.config.tailwind')

describe('prettier.config.tailwind', () => {
  it('should extend the base config with the Tailwind plugin last', () => {
    const { plugins, ...options } = tailwind

    expect(options).toEqual(base)
    expect(plugins.at(-1)).toBe('prettier-plugin-tailwindcss')
  })
})
