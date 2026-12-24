import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
    testTimeout: 60_000,
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      // Raise these when coverage improves; never lower them.
      thresholds: { statements: 71, branches: 66, functions: 76, lines: 73 },
    },
  },
});
