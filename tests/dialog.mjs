import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openExample } from './helpers/catalogue.mjs';

const browser = await openExample('dialog');
const { evaluate, command, click, key } = browser;
try {
  for (const [width, height] of [
    [1280, 480],
    [320, 400],
  ]) {
    await command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    for (const scheme of ['light', 'dark']) {
      await evaluate((scheme) => {
        document.documentElement.dataset.colorScheme = scheme;
      }, scheme);
      await click('#export-settings-open');
      const bounds = () =>
        evaluate(() => {
          const panel = document.querySelector('#export-settings');
          const body = panel.querySelector('.hb-dialog__body');
          const rect = (selector) => panel.querySelector(selector).getBoundingClientRect().toJSON();
          return {
            open: panel.open,
            header: rect('.hb-dialog__header'),
            footer: rect('.hb-dialog__footer'),
            body: rect('.hb-dialog__body'),
            title: rect('.hb-dialog__title'),
            close: rect('.hb-dialog__close'),
            panelOverflow: panel.scrollHeight - panel.clientHeight,
            bodyOverflow: body.scrollHeight - body.clientHeight,
            scroll: body.scrollTop,
            direction: getComputedStyle(panel.querySelector('.hb-dialog__footer')).flexDirection,
            focus: document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.trim(),
            lastField: document.activeElement === panel.querySelector('label:last-child input'),
          };
        });
      const first = await bounds();
      assert.ok(first.open && first.header.top >= 0 && first.footer.bottom <= height);
      assert.ok(first.bodyOverflow > 0 && first.panelOverflow === 0, 'Only the form body needs vertical scroll');
      assert.ok(first.title.right <= first.close.left && first.title.height <= first.header.height);
      assert.equal(first.direction, width === 320 ? 'column' : 'row');
      assert.equal(first.focus, 'Close');
      for (let field = 0; field < 8; field++) await key('Tab');
      const last = await bounds();
      assert.ok(last.lastField && last.scroll > 0, JSON.stringify(last));
      assert.deepEqual(last.header, first.header);
      assert.deepEqual(last.footer, first.footer);
      await key('Tab');
      assert.equal((await bounds()).focus, 'Cancel');
      await key('Tab');
      assert.equal((await bounds()).focus, 'Save export settings');
      if (process.env.HB_TEST_ARTIFACTS) {
        const { data } = await command('Page.captureScreenshot');
        await writeFile(
          join(process.env.HB_TEST_ARTIFACTS, `dialog-${width}-${scheme}.png`),
          Buffer.from(data, 'base64')
        );
      }
      await key('Enter');
      assert.equal(await evaluate(() => document.activeElement.id), 'export-settings-open');
      await key('Enter');
      await key('Escape');
      assert.equal(await evaluate(() => document.querySelector('#export-settings').open), false);
      assert.deepEqual(
        await evaluate(() => {
          const body = document.querySelector('.demo-card__preview_variant_usage .hb-dialog__body');
          return [body.scrollHeight - body.clientHeight, getComputedStyle(body.parentElement).maxBlockSize];
        }),
        [0, 'none']
      );
      console.log(
        `${width}×${height} ${scheme}: body ${last.body.height}px, scrolled ${last.scroll}px, panel overflow ${last.panelOverflow}px, footer ${last.direction}`
      );
    }
  }
  await command('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
  await click('#export-settings-open');
  const roles = (await command('Accessibility.getFullAXTree')).nodes;
  assert.ok(
    roles.some((node) => node.role?.value === 'dialog' && node.name?.value === 'Workspace export and delivery settings')
  );
  const fields = roles.filter((node) => node.role?.value === 'textbox');
  assert.equal(fields.length, 8);
  assert.ok(fields.every((node) => node.name?.value));
  await key('Tab');
  assert.deepEqual(
    await evaluate(() => {
      const field = document.activeElement;
      return [getComputedStyle(field).outlineStyle, field.offsetHeight >= 44, field.matches(':focus-visible')];
    }),
    ['solid', true, true]
  );
  await command('Input.insertText', { text: 'Morning export' });
  await key('Enter');
  assert.equal(await evaluate(() => document.querySelector('#export-settings').returnValue), 'save');
  await click('#export-settings-open');
  await key('Tab');
  await command('Input.insertText', { text: ' unsaved' });
  await key('Escape');
  await click('#export-settings-open');
  assert.equal(await evaluate(() => document.querySelector('#export-settings input').value), 'Morning export');
  await click('#export-settings .hb-dialog__close');
  assert.equal(await evaluate(() => document.activeElement.id), 'export-settings-open');
} finally {
  await browser.close();
}
