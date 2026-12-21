module.exports = {
  testEnvironment: 'node',
  // TypeScript 6 dejo `types` vacio por defecto: los globals de Jest se declaran aparte.
  transform: { '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.test.json' }] },
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  setupFiles: ['./jest.setup.js'],
};
