import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './problems',
  testMatch: '**/*.test.js',
  fullyParallel: true,
  reporter: 'list'
});
