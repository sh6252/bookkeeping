module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testEnvironmentOptions: { resources: 'usable' },
  roots: ['<rootDir>/src', '<rootDir>/frontend/src'],
  testMatch: [
    '**/__tests__/**/*.[jt]s?(x)',
    '**/?(*.)+(test).[jt]s?(x)'
  ],
  collectCoverageFrom: [
    'src/**/*.[jt]s?(x)',
    'frontend/src/**/*.[jt]s?(x)',
    '!src/**/*.d.ts',
    '!src/index.ts',
    '!frontend/src/index.tsx'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  globals: {
    'ts-jest': {
      tsconfig: '<rootDir>/frontend/tsconfig.json'
    }
  }
};
