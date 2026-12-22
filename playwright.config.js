import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig } from '@playwright/test';

const external = process.env.HB_DEMO_URL;
// @web/dev-server treats localhost and 127.0.0.1 as wildcard binds.
const baseURL = external ?? 'http://[::1]:8197/demo/';
if (!/^https?:\/\/.+\/$/.test(baseURL)) throw new Error('HB_DEMO_URL must be an HTTP(S) directory ending in /');

export default defineConfig({
  testDir: './tests/e2e',
  outputDir: join(tmpdir(), 'hvab-blocks-playwright'),
  use: { baseURL, screenshot: 'only-on-failure' },
  webServer: external
    ? undefined
    : {
        command: 'npm start -- --hostname ::1 --port 8197',
        url: baseURL,
      },
});
