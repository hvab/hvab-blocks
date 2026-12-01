import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openExample } from './helpers/catalogue.mjs';

const { command, evaluate, key, version, close } = await openExample('tooltip');
try {
  for (const width of [1280, 320]) {
    await command('Emulation.setDeviceMetricsOverride', { width, height: 850, deviceScaleFactor: 1, mobile: false });
    for (const scheme of ['light', 'dark']) {
      await evaluate((scheme) => {
        document.documentElement.dataset.colorScheme = scheme;
      }, scheme);
      for (const zoom of [1, 2]) {
        const measured = await evaluate((zoom) => {
          document.body.style.zoom = zoom;
          const tip = document.querySelector('#import-tip');
          const preview = tip.closest('.demo-card__preview');
          const full = preview.querySelector('.hb-tooltip');
          const excerpt = tip.querySelector('.hb-tooltip__excerpt');
          const normalize = (el) => el.textContent.trim().replace(/\s+/g, ' ');
          const short = document.querySelectorAll(
            '.demo-card__preview_variant_float-surface-and-line-limit > .hb-tooltip'
          );
          const values = [...short, tip].map((el) => {
            const style = getComputedStyle(el);
            const expected = document.createElement('span');
            const floating = el.classList.contains('hb-tooltip_view_float');
            expected.style.background = floating ? 'var(--hb-color-base-float)' : 'var(--hb-color-base-brand)';
            expected.style.color = floating ? 'var(--hb-color-text-primary)' : 'var(--hb-color-text-brand-contrast)';
            el.append(expected);
            const correctColors =
              style.backgroundColor === getComputedStyle(expected).backgroundColor &&
              style.color === getComputedStyle(expected).color &&
              style.backgroundColor === getComputedStyle(el.querySelector('.hb-tooltip__arrow')).backgroundColor;
            expected.remove();
            return { foreground: style.color, surface: style.backgroundColor, correctColors };
          });
          return {
            values,
            contentMatches:
              normalize(full) === normalize(excerpt) &&
              normalize(excerpt) === normalize(preview.querySelector('details p')),
            clipped: excerpt.scrollHeight > excerpt.clientHeight,
            lines: excerpt.clientHeight / parseFloat(getComputedStyle(excerpt).lineHeight),
            fullReadable: full.scrollHeight === full.clientHeight && full.scrollWidth === full.clientWidth,
            fits: preview.scrollWidth === preview.clientWidth,
          };
        }, zoom);
        assert.equal(measured.values.length, 3);
        assert.ok(measured.values.every((entry) => entry.correctColors));
        assert.ok(
          measured.fullReadable && measured.fits && measured.contentMatches && measured.clipped,
          JSON.stringify(measured)
        );
        assert.equal(measured.lines, 2);
        console.log(
          `${version.product} ${width}/${scheme}/${zoom}x: wrapped original, two-line excerpt and arrow colors`,
          measured.values
        );
      }
      await evaluate(() => {
        document.body.style.zoom = 1;
        document.querySelector('[aria-describedby="import-tip"]').focus();
      });
      await key('Enter');
      assert.ok(
        await evaluate(() => {
          const p = document.querySelector('#import-tip + details p');
          const rect = p.getBoundingClientRect();
          return (
            p.closest('details').open &&
            rect.height > 0 &&
            p.scrollWidth === p.clientWidth &&
            p.textContent.includes('publish the draft')
          );
        })
      );
      if (process.env.HB_TEST_ARTIFACTS) {
        await mkdir(process.env.HB_TEST_ARTIFACTS, { recursive: true });
        await evaluate(() => document.querySelector('#import-tip').scrollIntoView({ block: 'center' }));
        const { data } = await command('Page.captureScreenshot');
        await writeFile(
          join(process.env.HB_TEST_ARTIFACTS, `tooltip-${width}-${scheme}.png`),
          Buffer.from(data, 'base64')
        );
      }
      await key(' ');
      assert.ok(await evaluate(() => !document.querySelector('#import-tip + details').open));
    }
  }
  const overridden = await evaluate(() => {
    const tip = document.querySelector('#import-tip');
    tip.style.setProperty('--hb-tooltip-lines', 1);
    tip.style.setProperty('--hb-tooltip-background', 'rgb(31 22 38)');
    tip.style.setProperty('--hb-tooltip-text-color', 'white');
    return [
      getComputedStyle(tip.querySelector('.hb-tooltip__excerpt')).webkitLineClamp,
      getComputedStyle(tip).backgroundColor,
      getComputedStyle(tip.querySelector('.hb-tooltip__arrow')).backgroundColor,
      getComputedStyle(tip).color,
    ];
  });
  assert.deepEqual(overridden, ['1', 'rgb(31, 22, 38)', 'rgb(31, 22, 38)', 'rgb(255, 255, 255)']);
  await command('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  const point = await evaluate(() => {
    const summary = document.querySelector('[aria-describedby="import-tip"]');
    summary.scrollIntoView({ block: 'center' });
    const { x, y, width, height } = summary.getBoundingClientRect();
    return { x: x + width / 2, y: y + height / 2, width, height };
  });
  assert.ok(point.width >= 44 && point.height >= 44);
  await command('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: point.x, y: point.y }] });
  await command('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  assert.ok(await evaluate(() => document.querySelector('#import-tip + details').open));
  console.log('Public line/background/text overrides and emulated touch disclosure passed.');
} finally {
  await close();
}
