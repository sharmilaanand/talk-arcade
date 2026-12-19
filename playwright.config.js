// Smoke tests. Run: npm test   (SITE_DIR=some/folder npm test tests another copy of the site)
const { defineConfig, devices } = require('@playwright/test');
const PORT = 8123;
module.exports = defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.js',
  timeout: 90000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:' + PORT, ...devices['Pixel 7'], trace: 'off' },
  webServer: { command: 'node tests/serve.js ' + PORT, url: 'http://localhost:' + PORT, reuseExistingServer: false },
});
