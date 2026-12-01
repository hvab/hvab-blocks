import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openExample } from './helpers/catalogue.mjs';

const { command, evaluate, key, click, close, version } = await openExample('alert');
const measurements = [];
const geometry = (id) =>
  evaluate((id) => {
    const alert = document.querySelector('#' + id + ' .hb-alert');
    const bounds = (selector) => {
      const { left, right, top, bottom, width, height } = alert.querySelector(selector).getBoundingClientRect();
      return { left, right, top, bottom, width, height };
    };
    return {
      viewport: window.innerWidth,
      width: alert.getBoundingClientRect().width,
      body: bounds('.hb-alert__body'),
      actions: bounds('.hb-alert__actions'),
      first: bounds('[data-storage="usage"]'),
      second: bounds('[data-storage="cleanup"]'),
    };
  }, id);
try {
  for (const scheme of ['light', 'dark']) {
    await evaluate((scheme) => (document.documentElement.dataset.colorScheme = scheme), scheme);
    const sizes = await evaluate(() =>
      [...document.querySelectorAll('.demo-card__preview_variant_sizes .hb-alert')].map((alert) => {
        const css = getComputedStyle(alert);
        return [
          css.paddingBlockStart,
          css.paddingInlineStart,
          getComputedStyle(alert.querySelector('.hb-alert__message')).fontSize,
        ];
      })
    );
    assert.deepEqual(sizes, [
      ['8px', '12px', '13px'],
      ['16px', '20px', '13px'],
      ['20px', '24px', '15px'],
    ]);
    const override = await evaluate(() => {
      const small = document.querySelector('.hb-alert_size_s');
      small.style.setProperty('--hb-alert-padding-block', '27px');
      const value = getComputedStyle(small).paddingBlockStart;
      small.style.removeProperty('--hb-alert-padding-block');
      return value;
    });
    assert.equal(override, '27px');
    await command('Emulation.setDeviceMetricsOverride', {
      width: 1280,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await evaluate(() => document.querySelector('.alert-width input').focus());
    await key('End');
    const wide = await geometry('workspace-alert');
    const sidebar = await geometry('sidebar-alert');
    assert.ok(wide.actions.left >= wide.body.right && wide.first.top === wide.second.top, JSON.stringify(wide));
    assert.ok(
      sidebar.actions.top >= sidebar.body.bottom && sidebar.second.top >= sidebar.first.bottom,
      JSON.stringify(sidebar)
    );
    await key('Home');
    const narrow = await geometry('workspace-alert');
    assert.equal(narrow.viewport, wide.viewport);
    assert.ok(
      narrow.actions.top >= narrow.body.bottom && narrow.second.top >= narrow.first.bottom,
      JSON.stringify(narrow)
    );
    await key('End');
    assert.deepEqual(await geometry('workspace-alert'), wide);
    measurements.push({ scheme, wide, narrow, sidebar });
    console.log('08', scheme, 'small/default/large padding and typography, public padding override passed');
    console.log(
      '11',
      scheme,
      JSON.stringify({
        viewport: wide.viewport,
        wide: [wide.width, wide.body.left, wide.actions.left, wide.first.top, wide.second.top],
        narrow: [narrow.width, narrow.body.top, narrow.actions.top, narrow.first.top, narrow.second.top],
      })
    );
    await command('Emulation.setDeviceMetricsOverride', {
      width: 320,
      height: 800,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await click('#workspace-alert [data-storage="usage"]');
    assert.match(await evaluate(() => document.querySelector('#workspace-alert output').textContent), /72 GB/);
    await key('Tab');
    assert.ok(
      await evaluate(
        () =>
          document.activeElement.dataset.storage === 'cleanup' &&
          getComputedStyle(document.activeElement).outlineStyle !== 'none'
      )
    );
    await key('Enter');
    assert.match(await evaluate(() => document.querySelector('#workspace-alert output').textContent), /Archive/);
    await key('Tab');
    await key(' ');
    assert.ok(
      await evaluate(
        () =>
          document.querySelector('#workspace-alert .hb-alert').hidden &&
          document.activeElement.matches('.alert-restore')
      )
    );
    await key('Enter');
    assert.equal(await evaluate(() => document.activeElement.dataset.storage), 'usage');
    assert.ok(
      await evaluate(() =>
        [...document.querySelectorAll('.alert-example .hb-alert button')].every((button) => {
          const rect = button.getBoundingClientRect();
          const box = button.closest('.hb-alert').getBoundingClientRect();
          return rect.left >= box.left && rect.right <= box.right && button.scrollWidth <= button.clientWidth + 1;
        })
      )
    );
  }
  await command('Emulation.setTouchEmulationEnabled', { enabled: true });
  assert.ok(
    await evaluate(() =>
      [...document.querySelectorAll('.alert-example .hb-alert button, .alert-width input')].every((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width >= 44 && rect.height >= 44;
      })
    )
  );
  if (process.env.HB_TEST_ARTIFACTS) {
    await writeFile(join(process.env.HB_TEST_ARTIFACTS, 'alert-layout.json'), JSON.stringify(measurements, null, 2));
    await evaluate(() => document.getElementById('docs-responsive-actions').scrollIntoView());
    const { data } = await command('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(process.env.HB_TEST_ARTIFACTS, 'alert-320-dark.png'), Buffer.from(data, 'base64'));
  }
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
  await key('Tab');
  assert.ok(await evaluate(() => getComputedStyle(document.activeElement).outlineStyle !== 'none'));
  console.log(
    version.product,
    '320px long actions, mouse + keyboard, dismiss/restore, touch and forced-color focus passed'
  );
} finally {
  await close();
}
