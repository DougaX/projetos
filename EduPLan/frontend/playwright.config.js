
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',

    fullyParallel: false,
    workers: 1,
    retries: 0,
    timeout: 30000,

    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    use: {
        baseURL: process.env.EDUPLAN_URL || 'http://localhost:5173',

        headless: false,
        screenshot: 'on',
        video: 'on',
        trace: 'retain-on-failure',
    },

    projects: [
        {
            name: 'Chromium',
            use: {
                ...devices['Desktop Chrome']
            },
        },
    ],
});
