import { defineConfig } from 'oxlint'

export default defineConfig({
  plugins: ['typescript', 'import', 'react'],
  categories: {
    correctness: 'error',
  },
  options: {
    // Type-information rules (floating promises, misused promises, …) via
    // oxlint-tsgolint; each workspace's tsconfig.json supplies the types.
    typeAware: true,
  },
  env: {
    browser: true,
    es2022: true,
  },
  ignorePatterns: [
    '**/dist/',
    '**/public/',
    // Node CLIs, not application code (same as ecs-desktop).
    '**/scripts/',
  ],
  rules: {
    'eslint/no-var': 'error',
    'eslint/no-console': ['warn', { allow: ['warn', 'error'] }],
    'eslint/no-unused-vars': [
      'error',
      {
        vars: 'all',
        varsIgnorePattern: '^_',
        args: 'after-used',
        argsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_|error',
      },
    ],
    'eslint/no-case-declarations': 'error',
    'eslint/no-fallthrough': 'error',
    'eslint/no-prototype-builtins': 'error',
    'eslint/no-empty': 'error',

    'typescript/ban-ts-comment': 'error',
    'typescript/no-explicit-any': 'error',
    'typescript/no-empty-object-type': 'error',
    'typescript/no-unsafe-function-type': 'error',

    'import/no-dynamic-require': 'warn',

    'react/rules-of-hooks': 'error',
    'react/exhaustive-deps': 'warn',
  },
})
