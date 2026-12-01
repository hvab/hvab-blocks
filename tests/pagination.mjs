import assert from 'node:assert/strict';
import { openExample } from './helpers/catalogue.mjs';

const { evaluate, command, key, click, close } = await openExample('pagination');
const state = () =>
  evaluate(() => {
    const demo = document.querySelector('[data-page-browser]');
    return [
      demo.querySelector('[data-page-summary]').textContent,
      demo.querySelector('[data-page-content]').textContent,
      demo.querySelector('[data-previous]').disabled,
      demo.querySelector('[data-next]').disabled,
    ];
  });
const jump = async (value) => {
  await click('#archive-page');
  await evaluate(() => document.activeElement.select());
  await key('Backspace');
  if (value) await command('Input.insertText', { text: value });
  await key('Enter');
};
try {
  for (const width of [320, 1280]) {
    await command('Emulation.setDeviceMetricsOverride', { width, height: 800, mobile: false, deviceScaleFactor: 1 });
    for (const scheme of ['light', 'dark']) {
      await evaluate((scheme) => {
        document.documentElement.dataset.colorScheme = scheme;
      }, scheme);
      await jump('1');
      assert.deepEqual(await state(), ['Page 1 of 120034', 'Full archive · Record 1', true, false]);
      await click('[data-next]');
      for (const invalid of ['', '1.5', '0', '120035', '<i>7</i>']) {
        await jump(invalid);
        assert.deepEqual(await state(), ['Page 2 of 120034', 'Full archive · Record 2', false, false]);
        assert.ok(
          await evaluate(
            () =>
              document.activeElement.getAttribute('aria-invalid') === 'true' &&
              !!document.getElementById(document.activeElement.getAttribute('aria-describedby')).textContent
          )
        );
      }
      await jump(' 0042 ');
      assert.deepEqual(await state(), ['Page 42 of 120034', 'Full archive · Record 42', false, false]);
      assert.ok(
        await evaluate(
          () =>
            !document.activeElement.hasAttribute('aria-invalid') &&
            !document.querySelector('#archive-page-error').textContent
        )
      );
      await jump('120034');
      assert.deepEqual(await state(), ['Page 120034 of 120034', 'Full archive · Record 120034', false, true]);
      assert.ok(
        await evaluate(() =>
          [...document.querySelectorAll('[data-page-browser] button, [data-page-browser] select, #archive-page')].every(
            (el) => el.offsetHeight >= 44 && el.offsetWidth >= 44
          )
        )
      );
      assert.ok(
        await evaluate(() => {
          const el = document.querySelector('[data-page-browser]');
          return el.scrollWidth <= el.clientWidth;
        })
      );
      await click('[data-previous]');
      assert.match((await state())[0], /120033/);
      await evaluate(() => document.querySelector('#archive-collection').focus());
      await key('f');
      assert.deepEqual(await state(), ['Page 1 of 1', 'Featured record · Record 1', true, true]);
      await key('f');
      console.log(width, scheme, 'first / middle / last / only, invalid and corrected input, native controls passed');
    }
  }
} finally {
  await close();
}
