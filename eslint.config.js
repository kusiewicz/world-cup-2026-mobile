// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: __dirname,
        project: './tsconfig.json',
        extraFileExtensions: ['.ttf', '.png', '.webp'],
      },
    },
    settings: {
      'import/parsers': {
        '@typescript-eslint/parser': ['.ts', '.tsx'],
      },
      'import/resolver': {
        node: true,
        typescript: true,
      },
      react: {
        version: 'detect',
      },
    },
    rules: {
      'import/no-named-as-default': 'off',
      'import/prefer-default-export': 'off',
      'import/order': 'off',
      'implicit-arrow-linebreak': 'off',
      'function-paren-newline': 'off',
      'consistent-return': 'off',
      'object-curly-newline': 'off',
      'operator-linebreak': 'off',
      'no-restricted-syntax': 'off',
      'class-methods-use-this': 'off',
      'import/no-cycle': 'off',
      '@typescript-eslint/indent': 'off',
      'react/require-default-props': 'off',
      'react/jsx-props-no-spreading': 'off',
      'no-confusing-arrow': 'off',
      'react/no-array-index-key': 'off',
      'react/jsx-one-expression-per-line': 'off',
      'react/no-this-in-sfc': 'off',
      'react/prop-types': 'off',
      'func-names': 'off',
      '@typescript-eslint/no-explicit-any': 'error',
      'react-hooks/exhaustive-deps': 'off',
      'import/no-extraneous-dependencies': 'off',
      'newline-per-chained-call': 'off',
      'max-len': ['off', { code: 120 }],
      'react/react-in-jsx-scope': 'off',
      'no-unused-vars': 'off',
      'no-implicit-coercion': 'error',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', ignoreRestSiblings: true }],
      'react/jsx-curly-newline': [
        'error',
        {
          multiline: 'consistent',
          singleline: 'consistent',
        },
      ],
      'react/jsx-wrap-multilines': [
        'error',
        {
          declaration: 'parens-new-line',
          assignment: 'parens-new-line',
          return: 'parens-new-line',
          arrow: 'parens-new-line',
          condition: 'parens-new-line',
          logical: 'parens-new-line',
          prop: 'ignore',
        },
      ],
    },
  },
]);
