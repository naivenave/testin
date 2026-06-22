import type { Config } from "jest";

const config: Config = {
    rootDir: '.',
    testEnvironment: "jsdom",
    transform: {
        "^.+\\.tsx?$": "babel-jest", // Transpile TypeScript components using ts-jest
    },
    setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
    moduleNameMapper: {
        // Mock CSS, Less, Sass, and static assets which Jest can't process natively
        "\\.(css|less|sass|scss)$": "identity-obj-proxy",
        "\\.(gif|ttf|eot|svg|png)$": "<rootDir>/__mocks__/fileMock.js",
    },
    testPathIgnorePatterns: ['/node_modules', '/dist/'],
    collectCoverageFrom: [
        'src/**/*.{js,jsx,ts,tsx}',
        '!src/main.tsx',
        '!src/**/*.d.ts'
    ]
};
