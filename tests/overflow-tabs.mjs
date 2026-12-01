import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openExample } from './helpers/catalogue.mjs';

const { command, evaluate, key, click, close, version } = await openExample('tabs');
const resize = (width) =>
  evaluate(async (width) => {
    document.querySelector('.workspace-sections').style.inlineSize = width + 'px';
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, width);
const active = () =>
  evaluate(() => {
    const tabs = [...document.querySelectorAll('.workspace-tab-row [role="tab"]')];
    const selected = tabs.filter((tab) => tab.getAttribute('aria-selected') === 'true');
    const panels = [...document.querySelectorAll('.workspace-sections [role="tabpanel"]:not([hidden])')];
    if (
      selected.length !== 1 ||
      selected[0].hidden ||
      panels.length !== 1 ||
      panels[0].id !== selected[0].getAttribute('aria-controls') ||
      panels[0].getAttribute('aria-labelledby') !== selected[0].id ||
      tabs.filter((tab) => tab.tabIndex === 0).length !== 1
    )
      throw new Error('Selected tab, roving focus and panel must agree');
    return selected[0].id;
  });
const focused = () => evaluate(() => document.activeElement.id || document.activeElement.textContent.trim());

try {
  for (const width of [1280, 320]) {
    await command('Emulation.setDeviceMetricsOverride', { width, height: 800, deviceScaleFactor: 1, mobile: false });
    for (const scheme of ['light', 'dark']) {
      await evaluate((scheme) => (document.documentElement.dataset.colorScheme = scheme), scheme);
      await resize(240);
      await click('#workspace-tab-overview');
      await click('.workspace-more');
      await click('#workspace-menu button:nth-child(4)');
      assert.equal(await active(), 'workspace-tab-reports');
      assert.equal(await focused(), 'workspace-tab-reports');
      assert.ok(
        await evaluate(() => {
          const tab = document.querySelector('#workspace-tab-reports');
          return (
            tab.getBoundingClientRect().right <= document.querySelector('.workspace-more').getBoundingClientRect().left
          );
        })
      );
      await key('Tab');
      assert.equal(await focused(), 'More');
      await key('ArrowDown');
      await key('End');
      assert.equal(await focused(), 'Archive');
      await key('Enter');
      assert.equal(await active(), 'workspace-tab-reports');
      await key('Home');
      await key('ArrowDown');
      assert.equal(await focused(), 'Issues 0');
      await key('Enter');
      assert.equal(await active(), 'workspace-tab-issues');
      assert.equal(await focused(), 'workspace-tab-issues');
      await key('Tab');
      await key('ArrowUp');
      await key('Escape');
      assert.equal(await focused(), 'More');
      await key('ArrowDown');
      await key('Tab');
      assert.equal(await focused(), 'workspace-panel-issues');
      assert.ok(await evaluate(() => document.querySelector('#workspace-menu').hidden));
      assert.ok(
        await evaluate(() => {
          const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
          return ids.length === new Set(ids).size;
        })
      );
      const tree = (await command('Accessibility.getFullAXTree')).nodes;
      assert.ok(tree.some((node) => node.role?.value === 'tab' && node.name?.value === 'Issues 0'));
      if (width === 1280) {
        await click('.workspace-more');
        await resize(940);
        assert.equal(await focused(), 'workspace-tab-issues');
        assert.ok(
          await evaluate(
            () => document.querySelector('.workspace-more').hidden && document.querySelector('#workspace-menu').hidden
          )
        );
        await key('End');
        assert.equal(await active(), 'workspace-tab-settings');
        await key('Home');
        assert.equal(await active(), 'workspace-tab-overview');
      }
      if (width === 320 && scheme === 'dark' && process.env.HB_TEST_ARTIFACTS) {
        await click('.workspace-more');
        const { data } = await command('Page.captureScreenshot', { format: 'png' });
        await writeFile(join(process.env.HB_TEST_ARTIFACTS, 'overflow-tabs-320-dark.png'), Buffer.from(data, 'base64'));
        await key('Escape');
      }
      console.log(
        width,
        scheme,
        'mouse and keyboard selection, disabled item, zero counter, panel focus and AX passed'
      );
    }
  }
  await command('Emulation.setTouchEmulationEnabled', { enabled: true });
  await evaluate(() => {
    const tab = document.querySelector('.workspace-tab-row [aria-selected="true"]');
    tab.textContent = 'A';
  });
  assert.ok(
    await evaluate(() =>
      [...document.querySelectorAll('.workspace-tab-row button:not([hidden]), .workspace-width input')].every(
        (element) => {
          const bounds = element.getBoundingClientRect();
          return bounds.width >= 44 && bounds.height >= 44;
        }
      )
    ),
    'Touch targets including a single-letter tab without an icon or counter'
  );
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
  await evaluate(() => document.querySelector('.workspace-more').focus());
  await key('ArrowDown');
  assert.ok(
    await evaluate(() => getComputedStyle(document.activeElement).outlineStyle !== 'none'),
    'Forced-color focus'
  );
  console.log(version.product, 'touch targets and forced-color focus passed');
} finally {
  await close();
}
