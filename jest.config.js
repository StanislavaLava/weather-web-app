export default {
  testEnvironment: 'jsdom',
  clearMocks: true,
  testMatch: ['**/src/**/*.test.js', '**/src/sanity.test.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  collectCoverage: true,
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/sanity.test.js',
  ],
  coverageReporters: ['text', 'lcov'],
};
