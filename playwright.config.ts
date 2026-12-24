import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
 testDir:'./tests/e2e',workers:1,reporter:'list',timeout:30000,
 use:{baseURL:'http://127.0.0.1:4173',trace:'retain-on-failure',launchOptions:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{}},
 projects:[{name:'desktop',use:{...devices['Desktop Chrome']}},{name:'mobile',use:{...devices['Pixel 7']}}],
 webServer:{command:'node scripts/serve-export.mjs',url:'http://127.0.0.1:4173/my-portfolio/',reuseExistingServer:!process.env.CI,timeout:15000}
});
