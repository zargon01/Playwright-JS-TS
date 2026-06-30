// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 30 * 1000, //timeout for each test case 30 seconds
  expect: {
    timeout: 5000  //timeout for each expect assertion 5 seconds
  },
  reporter: 'html', //reporter to generate HTML report after test execution
  use: {
    headless: false, //run tests in headed mode (with browser UI)
    browserName: 'chromium' ,//opens the test in chromium browser by default. 
    screenshot: 'on' ,//take screenshot on failure of test case
    trace: 'retain-on-failure' , //record trace on failure of test case for debugging purposes
  }

});

module.exports = config