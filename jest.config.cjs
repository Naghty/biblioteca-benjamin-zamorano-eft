module.exports = {
  testEnvironment: 'jest-fixed-jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleNameMapper: { '\\.(css)$': 'identity-obj-proxy' },
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  coverageDirectory: 'coverage/unit',
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/browser.js',
    '!src/setupTests.js',
    '!src/test-utils.jsx',
  ],
  coverageThreshold: {
    global: { statements: 70, functions: 70, lines: 70 },
  },
}
