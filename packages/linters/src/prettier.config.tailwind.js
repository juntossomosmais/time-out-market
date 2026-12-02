const base = require('./prettier.config')

module.exports = {
  ...base,
  // ESM-only plugin: registered by name so Prettier imports it, and kept last
  // as the plugin requires.
  plugins: [...(base.plugins ?? []), 'prettier-plugin-tailwindcss'],
}
