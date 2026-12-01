import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openBrowser } from './chrome.mjs';

const base = process.env.HB_DEMO_URL || new URL('../../demo/', import.meta.url).href;
const keyCodes = {
  Tab: 9,
  Enter: 13,
  Escape: 27,
  ' ': 32,
  End: 35,
  Home: 36,
  ArrowLeft: 37,
  ArrowUp: 38,
  ArrowRight: 39,
  ArrowDown: 40,
  Backspace: 8,
  Delete: 46,
};

export async function openExample(name) {
  const directory = await mkdtemp(join(tmpdir(), 'hvab-example-'));
  let browser;
  async function close() {
    try {
      await browser?.close();
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  }
  async function goto(name) {
    const url = new URL(name + '.html', base).href;
    await browser.command('Page.navigate', { url });
    for (let i = 0; i < 100; i++) {
      if (await browser.evaluate((url) => location.href === url && document.readyState === 'complete', url)) return;
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
    throw new Error('Could not load ' + url);
  }
  try {
    browser = await openBrowser(directory, fileURLToPath(new URL('../../', import.meta.url)));
    await goto(name);
    return {
      ...browser,
      goto,
      close,
      async key(key, modifiers = 0) {
        const code = key === ' ' ? 'Space' : key.length === 1 ? 'Key' + key.toUpperCase() : key;
        const params = {
          key,
          code,
          modifiers,
          windowsVirtualKeyCode: keyCodes[key] ?? key.toUpperCase().charCodeAt(0),
        };
        await browser.command('Input.dispatchKeyEvent', {
          type: 'keyDown',
          ...params,
          text: key.length === 1 && !modifiers ? key : key === 'Enter' ? '\r' : undefined,
        });
        await browser.command('Input.dispatchKeyEvent', { type: 'keyUp', ...params });
      },
      async click(selector) {
        const point = await browser.evaluate((selector) => {
          const element = document.querySelector(selector);
          element.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
          const rect = element.getBoundingClientRect();
          return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
        }, selector);
        for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) {
          await browser.command('Input.dispatchMouseEvent', { type, ...point, button: 'left', clickCount: 1 });
        }
      },
    };
  } catch (error) {
    await close();
    throw error;
  }
}
