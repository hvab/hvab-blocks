import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openExample } from './helpers/catalogue.mjs';

const { command, evaluate, key, click, close, version } = await openExample('popover');
const focus = () => evaluate(() => document.activeElement.id);
const active = (id) => evaluate((id) => document.getElementById(id).getAttribute('aria-activedescendant'), id);
const type = (text) => command('Input.insertText', { text });
async function moveTo(selector) {
  const point = await evaluate((selector) => {
    const element = document.querySelector(selector);
    element.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const { left, top, width, height } = element.getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2 };
  }, selector);
  await command('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point });
}

try {
  for (const width of [1280, 320]) {
    await command('Emulation.setDeviceMetricsOverride', { width, height: 850, deviceScaleFactor: 1, mobile: false });
    for (const scheme of ['light', 'dark']) {
      await command('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 0, y: 0 });
      await evaluate((scheme) => {
        document.documentElement.dataset.colorScheme = scheme;
        document.querySelector('#file-actions').focus();
      }, scheme);
      await key('Enter');
      assert.equal(await focus(), 'file-query');
      await type('du');
      await key('ArrowDown');
      assert.equal(await active('file-query'), 'file-duplicate');
      await type('p');
      assert.equal(await focus(), 'file-query');
      assert.equal(await active('file-query'), 'file-duplicate');
      const ax = (await command('Accessibility.getFullAXTree')).nodes;
      const search = ax.find((node) => node.role.value === 'searchbox' && node.name.value === 'Filter file actions');
      assert.equal(
        search.properties.find((p) => p.name === 'activedescendant').value.relatedNodes[0].idref,
        'file-duplicate'
      );
      assert.ok(ax.some((node) => node.role.value === 'menu' && node.name.value === 'File commands'));
      assert.ok(ax.some((node) => node.role.value === 'dialog' && node.name.value === 'File actions'));
      await key('Home');
      assert.equal(await evaluate(() => document.activeElement.selectionStart), 0);
      await key('End');
      assert.equal(await evaluate(() => document.activeElement.selectionStart), 3);
      await key('Enter');
      assert.match(
        await evaluate(() => document.querySelector('[data-file-result]').textContent),
        /Created Quarterly report/
      );
      assert.equal(await focus(), 'file-actions');
      await key('ArrowDown');
      await type('<span>no match</span>');
      assert.equal(await evaluate(() => document.querySelector('#file-panel [data-empty]').textContent), 'No matches.');
      assert.equal(await evaluate(() => document.querySelectorAll('#file-commands button:not([hidden])').length), 0);
      await click('#file-panel [data-clear]');
      assert.equal(await focus(), 'file-query');
      await key('ArrowDown');
      await key('End');
      assert.equal(await active('file-query'), 'file-move');
      await key('Home');
      assert.equal(await active('file-query'), 'file-details');
      await key('ArrowUp');
      assert.equal(await active('file-query'), null);
      await key('ArrowUp');
      await key('ArrowRight');
      assert.equal(await focus(), 'folder-query');
      await key('ArrowLeft');
      assert.equal(await focus(), 'file-query');
      assert.equal(await active('file-query'), 'file-move');
      await key('ArrowRight');
      await type('pro');
      await key('ArrowDown');
      assert.equal(await active('folder-query'), 'folder-projects');
      await key('Enter');
      assert.equal(await evaluate(() => document.querySelector('[data-file-location]').textContent), 'Projects');

      await click('#file-actions');
      assert.equal(await focus(), 'file-actions');
      await moveTo('#file-query');
      await moveTo('#file-move');
      assert.equal(await focus(), 'file-query', 'hovering the parent must not focus the submenu');
      assert.equal(await evaluate(() => document.querySelector('#folder-panel').hidden), false);
      await moveTo('#folder-query');
      assert.equal(await focus(), 'folder-query');
      if (process.env.HB_TEST_ARTIFACTS) {
        await mkdir(process.env.HB_TEST_ARTIFACTS, { recursive: true });
        const { data } = await command('Page.captureScreenshot');
        await writeFile(
          join(process.env.HB_TEST_ARTIFACTS, `file-menu-${width}-${scheme}.png`),
          Buffer.from(data, 'base64')
        );
      }
      const panelsFit = await evaluate(() => {
        const preview = document.querySelector('.file-menu').closest('.demo-card__preview').getBoundingClientRect();
        return [...document.querySelectorAll('.file-menu [role="dialog"]')].every((panel) => {
          const { left, right } = panel.getBoundingClientRect();
          return left >= preview.left && right <= preview.right;
        });
      });
      assert.ok(panelsFit);
      await key('Escape');
      assert.equal(await focus(), 'file-query');
      await key('Escape');
      assert.equal(await focus(), 'file-actions');
      for (const modifiers of [0, 8]) {
        await evaluate(() => document.querySelector('#file-actions').focus());
        await key('Enter');
        await key('Tab', modifiers);
        assert.ok(
          await evaluate(
            () => !document.activeElement.closest('.file-menu') && document.activeElement !== document.body
          )
        );
        assert.equal(await evaluate(() => document.querySelector('#file-panel').hidden), true);
      }
      console.log(
        `${version.product} ${width}/${scheme}: keyboard editing, commands, AX, pointer submenu, Tab exits and fit passed`
      );
    }
  }
  await command('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
  await evaluate(() => document.querySelector('#file-actions').focus());
  await key('ArrowDown');
  await key('ArrowDown');
  const geometry = await evaluate(() => {
    const visible = [...document.querySelectorAll('.file-menu button, .file-menu input')].filter((el) =>
      el.checkVisibility()
    );
    return {
      coarse: matchMedia('(pointer: coarse)').matches,
      targets: visible.map((el) => [el.offsetWidth, el.offsetHeight]),
      outline: getComputedStyle(document.querySelector('[data-highlighted]')).outlineStyle,
    };
  });
  assert.ok(geometry.coarse);
  assert.ok(geometry.targets.every(([w, h]) => w >= 44 && h >= 44));
  assert.equal(geometry.outline, 'solid');
  console.log('Emulated touch targets and forced-color active outline', geometry);
} finally {
  await close();
}
