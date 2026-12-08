import stylistic from '@stylistic/eslint-plugin'

export default [{
  files: ['cloud/**/*.js'],
  languageOptions: { sourceType: 'commonjs', globals: { Parse: 'readonly' } },
  plugins: { '@stylistic': stylistic },
  rules: { '@stylistic/quotes': ['warn', 'single'] }
}]
