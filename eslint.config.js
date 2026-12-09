const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = defineConfig([
  { ignores: ['dist/**', 'ios/**', 'android/**', '.expo/**'] },
  expoConfig,
  eslintPluginPrettierRecommended,
]);
