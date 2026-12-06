import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    clearMocks: false,
    projects: [
      {
        extends: true,
        test: {
          exclude: ['src/**/*.int.spec.ts'],
          include: ['src/**/*.spec.ts'],
          name: 'Unit',
        },
      },
      {
        extends: true,
        test: {
          include: ['src/**/*.int.spec.ts'],
          name: 'Integration',
        },
      },
    ],
    sequence: {
      hooks: 'parallel',
    },
  },
});
