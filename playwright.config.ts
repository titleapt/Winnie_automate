import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
    testDir: "./tests",

    /* Run tests in files in parallel */
    fullyParallel: true,
    globalSetup: './global-setup.ts',
    /* Fail the build on CI if you accidentally left test.only in the source code. */
    // forbidOnly: !!process.env.CI,
    /* Retry on CI only */
    retries: process.env.CI ? 2 : 0,
    /* Opt out of parallel tests on CI. */
    workers: process.env.CI ? 1 : 1,
    /* Reporter to use. See https://playwright.dev/docs/test-reporters */
    reporter: [["list"], ["html"]],
    use: {
        baseURL: 'https://dev.gowinnie.store/',
        trace: "retain-on-failure",
        ignoreHTTPSErrors: true,
        headless: false, 
        viewport: { width: 1280, height: 720 },
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    projects: [
    {
        name: 'chromium',
        use: { browserName: 'chromium' },
    },
    ],
})