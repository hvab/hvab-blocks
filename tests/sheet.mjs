import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openExample } from './helpers/catalogue.mjs';

const { evaluate, command, key, click, close } = await openExample('sheet');
const measurements = [];
const metrics = (width, height) =>
  command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
const bounds = () =>
  evaluate(() => {
    const dialog = document.querySelector('#sheet-review');
    const panel = dialog.querySelector('.hb-sheet__panel');
    const content = panel.querySelector('.hb-sheet__content');
    const finish = content.querySelector('[data-finish]');
    const rect = panel.getBoundingClientRect();
    const style = getComputedStyle(content);
    return {
      open: dialog.open,
      x: rect.left,
      y: rect.top,
      w: rect.width,
      h: rect.height,
      bottom: innerHeight - rect.bottom,
      right: innerWidth - rect.right,
      scroll: content.scrollTop,
      scrollExtent: content.scrollHeight - content.clientHeight,
      finalVisible: finish.getBoundingClientRect().bottom <= content.getBoundingClientRect().bottom,
      focus: document.activeElement.id || document.activeElement.textContent.trim(),
      selected: [...panel.querySelectorAll('[aria-pressed="true"]')].map((element) => element.textContent.trim()),
      transition: getComputedStyle(panel).transitionDuration,
      padding: [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft],
      touch: [...panel.querySelectorAll('button')]
        .filter((button) => button.offsetHeight)
        .every((button) => button.offsetHeight >= 44 && button.offsetWidth >= 44),
    };
  });
try {
  for (const [width, height] of [
    [1280, 800],
    [320, 400],
  ]) {
    await metrics(width, height);
    for (const scheme of ['light', 'dark']) {
      for (const dir of ['ltr', 'rtl']) {
        await evaluate(
          (scheme, dir) => {
            document.documentElement.dataset.colorScheme = scheme;
            document.querySelector('#sheet-review').dir = dir;
          },
          scheme,
          dir
        );
        for (const side of ['top', 'start', 'end', 'bottom']) {
          const opener = `#sheet-edges [data-edge="${side}"]`;
          await click(opener);
          let state = await bounds();
          assert.ok(state.open && state.touch);
          assert.equal(state.focus, 'sheet-review-title');
          assert.equal(state.scroll, 0);
          if (side === 'top') assert.equal(state.y, 0);
          if (side === 'start' || side === 'end') {
            assert.equal(state[(side === 'start') === (dir === 'ltr') ? 'x' : 'right'], 0);
            assert.deepEqual([state.y, state.bottom, state.w], [0, 0, Math.min(384, width - 24)]);
          }
          if (side === 'bottom') {
            assert.deepEqual([state.bottom, state.h], [0, 192]);
            await key('Tab');
            await key('Tab');
            await key(' ');
            state = await bounds();
            assert.deepEqual([state.h, state.selected], [320, ['Medium']]);
            await key('Tab');
            await key('Enter');
            state = await bounds();
            assert.deepEqual([state.h, state.selected], [Math.min(512, height - 24), ['Large']]);
            await metrics(width, 300);
            state = await bounds();
            assert.deepEqual([state.h, state.bottom], [276, 0]);
            await key('Tab');
            state = await bounds();
            assert.ok(state.scroll > 0 && state.finalVisible);
            assert.equal(state.focus, 'Finish review');
            await key('Enter');
            await metrics(width, height);
          } else {
            await key('Tab');
            assert.equal((await bounds()).focus, 'Finish review');
            await key('Escape');
          }
          assert.equal((await bounds()).open, false);
          assert.equal(await evaluate(() => document.activeElement.dataset.edge), side);
          measurements.push({ width, height, scheme, dir, side, ...state });
        }
      }
    }
  }
  await metrics(320, 480);
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await command('Emulation.setSafeAreaInsetsOverride', { insets: { top: 15, right: 22, bottom: 18, left: 28 } });
  await click('#sheet-edges [data-edge="start"]');
  const safe = await bounds();
  assert.deepEqual(safe.padding, ['15px', '22px', '18px', '28px']);
  assert.equal(safe.transition, '0s');
  await evaluate(() => document.querySelector('#sheet-review').style.setProperty('--hb-sheet-panel-width', '210px'));
  assert.equal((await bounds()).w, 210);
  await key('Escape');
  await click('#sheet-edges [data-edge="bottom"]');
  await evaluate(() => document.querySelector('#sheet-review').style.setProperty('--hb-sheet-panel-height', '240px'));
  assert.equal((await bounds()).h, 240);
  assert.equal((await bounds()).padding[2], '18px');
  await evaluate(() => document.querySelector('#sheet-review').removeAttribute('style'));
  if (process.env.HB_TEST_ARTIFACTS) {
    const { data } = await command('Page.captureScreenshot');
    await writeFile(join(process.env.HB_TEST_ARTIFACTS, 'sheet-small-rtl.png'), Buffer.from(data, 'base64'));
    await writeFile(join(process.env.HB_TEST_ARTIFACTS, 'sheet-edges.json'), JSON.stringify(measurements, null, 2));
  }
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
  const roles = (await command('Accessibility.getFullAXTree')).nodes;
  assert.ok(roles.some((node) => node.role?.value === 'dialog' && node.name?.value === 'Export review'));
  assert.ok(roles.some((node) => node.role?.value === 'group' && node.name?.value === 'Panel height'));
  for (const name of ['Small', 'Medium', 'Large']) {
    const button = roles.find((node) => node.role?.value === 'button' && node.name?.value === name);
    assert.equal(
      button.properties.find((property) => property.name === 'pressed').value.value,
      String(name === 'Small')
    );
  }
  console.log(
    `${measurements.length} edge/scheme/viewport/direction combinations; 192/320/512px snap heights (276px after resize), 44px controls; emulated physical safe-area paddings ${safe.padding.join('/')}, reduced motion ${safe.transition}`
  );
} finally {
  await close();
}
