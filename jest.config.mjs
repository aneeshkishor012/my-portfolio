import nextJest from 'next/jest.js';
const createJestConfig=nextJest({dir:'./'});
export default createJestConfig({testEnvironment:'jsdom',testMatch:['<rootDir>/tests/unit/**/*.test.js'],setupFilesAfterEnv:['<rootDir>/tests/setup.js'],moduleNameMapper:{'^@/(.*)$':'<rootDir>/$1'}});
