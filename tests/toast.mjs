import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openExample } from './helpers/catalogue.mjs';

const { evaluate, command, key, click, close } = await openExample('toast');
const demo = '#notification-positions';
const measurements = [];
try {
  const geometry = () =>
    evaluate(() => {
      const frame = document.querySelector('.demo-toast-frame');
      const region = frame.querySelector('.hb-toaster');
      const rect = region.getBoundingClientRect();
      const bounds = frame.getBoundingClientRect();
      const cards = [...region.querySelectorAll('.hb-toast')];
      return {
        selection: region.dataset.placement,
        left: rect.left - bounds.left,
        right: bounds.right - rect.right,
        top: rect.top - bounds.top,
        bottom: bounds.bottom - rect.bottom,
        width: rect.width,
        available: bounds.width,
        gap: cards.length > 1 ? cards[1].getBoundingClientRect().top - cards[0].getBoundingClientRect().bottom : null,
        titles: cards.map((card) => card.querySelector('.hb-toast__title').textContent),
        animation: getComputedStyle(cards.at(-1)).animationName,
        closeSize: cards.at(-1).querySelector('button').getBoundingClientRect().height,
        fitsMessage: cards.every((card) => {
          const content = card.querySelector('.hb-toast__content');
          return content.scrollWidth <= content.clientWidth;
        }),
      };
    });
  await click(demo + ' [data-add]');
  await key('Enter');
  assert.deepEqual((await geometry()).titles, ['Export 1', 'Export 2', 'Export 3']);
  for (const width of [1280, 320]) {
    await command('Emulation.setDeviceMetricsOverride', { width, height: 800, deviceScaleFactor: 1, mobile: false });
    for (const scheme of ['light', 'dark']) {
      for (const dir of ['ltr', 'rtl']) {
        await evaluate(
          (scheme, dir) => {
            document.documentElement.dataset.colorScheme = scheme;
            document.querySelector('#notification-positions').dir = dir;
            document.querySelector('[name="corner"]').focus();
          },
          scheme,
          dir
        );
        for (const corner of ['bottom-end', 'bottom-start', 'top-end', 'top-start']) {
          await evaluate((corner) => {
            const select = document.querySelector('#notification-positions select');
            select.value = corner;
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }, corner);
          const result = await geometry();
          assert.equal(result[corner.startsWith('top') ? 'top' : 'bottom'], 12);
          const physicalLeft = corner.endsWith('start') === (dir === 'ltr');
          assert.equal(
            result[physicalLeft ? 'left' : 'right'],
            12,
            JSON.stringify({ width, scheme, dir, corner, result })
          );
          assert.equal(result.width, width === 320 ? result.available - 24 : 320);
          assert.equal(result.gap, 8);
          assert.deepEqual(result.titles, ['Export 1', 'Export 2', 'Export 3']);
          assert.ok(result.fitsMessage && result.closeSize >= 44);
          assert.equal(result.animation, 'hb-toast-enter');
          measurements.push({ width, scheme, dir, corner, ...result });
        }
      }
    }
  }
  await evaluate(() => {
    const region = document.querySelector('.demo-toast-frame .hb-toaster');
    region.style.cssText = '--hb-toaster-width: 180px; --hb-toaster-inset-inline: 18px; --hb-toaster-inset-block: 7px;';
    region.lastElementChild.querySelector('.hb-toast__message').textContent = 'WorkspaceSummary_'.repeat(12);
  });
  const override = await geometry();
  assert.equal(override.width, 180);
  assert.equal(override.top, 7);
  assert.equal(override.right, 18);
  assert.ok(override.fitsMessage);
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await click(demo + ' [data-add]');
  assert.equal((await geometry()).animation, 'none');
  assert.deepEqual((await geometry()).titles, ['Export 2', 'Export 3', 'Export 4']);
  await click(demo + ' .hb-toast:last-child button');
  assert.deepEqual((await geometry()).titles, ['Export 2', 'Export 3']);
  await key('Enter');
  assert.deepEqual((await geometry()).titles, ['Export 2']);
  await click(demo + ' [data-add]');
  assert.deepEqual((await geometry()).titles, ['Export 2', 'Export 5']);
  await command('Emulation.setDeviceMetricsOverride', { width: 460, height: 800, deviceScaleFactor: 1, mobile: false });
  await evaluate(() => document.querySelector('.demo-toast-frame .hb-toaster').removeAttribute('style'));
  assert.ok((await geometry()).width > 320);
  await click(demo + ' .hb-checkbox');
  assert.equal((await geometry()).width, 320);
  await key(' ');
  assert.ok((await geometry()).width > 320);
  await command('Emulation.setDeviceMetricsOverride', { width: 320, height: 800, deviceScaleFactor: 1, mobile: false });
  const original = await evaluate(() => {
    const region = document.querySelector('.demo-card__preview_variant_usage .hb-toaster');
    const content = document.querySelector('[aria-label="Import details"]');
    content.scrollTop = content.scrollHeight;
    return {
      width: getComputedStyle(region).maxWidth,
      scroll: content.scrollTop,
      overflow: content.scrollHeight - content.clientHeight,
    };
  });
  assert.equal(original.width, '320px');
  assert.ok(original.scroll > 0 && Math.abs(original.scroll - original.overflow) <= 1);
  if (process.env.HB_TEST_ARTIFACTS) {
    const { data } = await command('Page.captureScreenshot');
    await writeFile(join(process.env.HB_TEST_ARTIFACTS, 'toast-320-rtl.png'), Buffer.from(data, 'base64'));
    await writeFile(join(process.env.HB_TEST_ARTIFACTS, 'toast-positions.json'), JSON.stringify(measurements, null, 2));
  }
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
  const roles = (await command('Accessibility.getFullAXTree')).nodes;
  assert.ok(roles.some((node) => node.role?.value === 'region' && node.name?.value === 'Export notifications'));
  assert.ok(roles.some((node) => node.role?.value === 'combobox' && node.name?.value === 'Notification corner'));
  assert.ok(
    roles.some((node) => node.role?.value === 'button' && node.name?.value === 'Dismiss export 5 notification')
  );
  console.log(
    `${measurements.length} corner/width/scheme/direction measurements; 12px edges, 8px gaps; 180px override with 18px/7px insets; long-content scroll ${original.scroll}px`
  );
} finally {
  await close();
}
