import js from '@eslint/js';
import globals from 'globals';
import jestPlugin from 'eslint-plugin-jest';
import eslintConfigPrettier from 'eslint-config-prettier';

export default [
  //  игнорировать папки сборки и отчётов тестов
  {
    ignores: ['dist/**', 'coverage/**', 'node_modules/**'],
  },
  // Базовые рекомендуемые правила для JavaScript
  js.configs.recommended,

  // Отключение конфликтующих с Prettier правил
  eslintConfigPrettier,

  {
    // Применяем настройки для всех JS-файлов
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser, // Разрешаем использовать window, document, fetch
        ...globals.node, // Разрешаем использовать process, console
      },
    },
    rules: {
      'no-unused-vars': 'warn', // Предупреждать, если переменная создана, но не используется
      'no-console': 'off', // Разрешаем использовать console.log (пока идет разработка)
    },
  },

  // Отдельные настройки для файлов тестов
  {
    files: ['**/*.test.js', '**/__tests__/**/*.js'],
    plugins: {
      jest: jestPlugin,
    },
    languageOptions: {
      globals: jestPlugin.environments.globals.globals,
    },
    rules: {
      ...jestPlugin.configs.recommended.rules,
    },
  },
];
