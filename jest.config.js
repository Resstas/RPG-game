module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: [
    'src/js/weapon/**/*.js',
    '!src/js/weapon/index.js',
  ],
  coverageThreshold: {
    global: {
      lines: 70,
      functions: 70,
      branches: 70,
      statements: 70,
    },
  },
  transform: {
    '^.+\\.js$': 'babel-jest',
  },
};
