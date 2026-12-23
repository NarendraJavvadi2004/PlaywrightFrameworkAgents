



import 'dotenv/config';

import { defineConfig } from '@playwright/test';

export default defineConfig({

    // Test location
    testDir: './tests',

    // Parallel execution
    fullyParallel: true,

    // CI execution settings
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: process.env.CI ? 2 : undefined,

    // Test timeout
    timeout: 30_000,

    // Assertion timeout
    expect: {
        timeout: 5_000
    },

    // Reporting
    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }]
    ],

    // Generated test artifacts
    outputDir: 'test-results',

    // Common browser settings
    use: {

        baseURL: process.env.BASE_URL?.includes('saucedemo')
            ? 'https://demowebshop.tricentis.com'
            : (process.env.BASE_URL ?? 'https://demowebshop.tricentis.com'),

        headless: true,

        actionTimeout: 10_000,

        navigationTimeout: 30_000,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure'

    },

    // Browser projects
    projects: [
        {
            name: 'chromium',
            use: {
                browserName: 'chromium'
            }
        }
    ]

});
