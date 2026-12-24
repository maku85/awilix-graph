import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
    testTimeout: 60_000,
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      // The CLI runs in a child process in e2e.test.ts, where v8 coverage cannot see it.
      exclude: ['src/cli.ts'],
      // Raise these when coverage improves; never lower them.
      thresholds: { statements: 87, branches: 78, functions: 90, lines: 89 },
    },
  },
});
