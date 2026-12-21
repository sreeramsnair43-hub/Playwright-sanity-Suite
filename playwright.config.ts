
import { defineConfig } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    timeout: 60000,

    fullyParallel: false,

    retries: 1,

    workers: 3,

    reporter: 'html',

    use: {

        
        baseURL: 'https://www.saucedemo.com/',

        headless: true,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        viewport: { width: 1280, height: 720 },

        actionTimeout: 15000,

        navigationTimeout: 45000,

    },

    projects: [

        {
            name: 'chrome',
            use: {
                browserName: 'chromium',
                channel: 'chrome'
            },
        },

        {
            name: 'firefox',
            use: {
                browserName: 'firefox'
            },
        }

    ]

});
