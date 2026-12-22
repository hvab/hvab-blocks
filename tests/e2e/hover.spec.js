import { chromium, expect, test } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });

const surfaces = [
  ['button', '.hb-button_view_normal', 'background-color'],
  ['link', '.hb-link', 'color'],
  ['tabs', '.hb-tabs__tab[aria-selected="false"]', 'color'],
  ['card', '.hb-card[data-clickable]', 'background-color'],
  ['breadcrumbs', 'a.hb-breadcrumbs__link', 'color'],
  ['pagination', '.hb-pagination__item:not([aria-current])', 'background-color'],
  ['table', '.hb-table__row_interactive:not([aria-selected])', 'background-color'],
  ['text-input', '.hb-text-input', 'border-color'],
  ['textarea', '.hb-textarea', 'border-color'],
  ['select', '.hb-select', 'border-color'],
  ['color-input', '.hb-color-input', 'border-color'],
  ['range-input', '.hb-range-input__control'],
  ['checkbox', '.hb-checkbox__box', 'border-color'],
  ['radio', '.hb-radio:not(:has(:checked)) .hb-radio__box', 'border-color'],
  ['switch', '.hb-switch__box', 'background-color'],
  ['radio-group', '.hb-radio-group__option:not(:has(:checked))', 'background-color', '::after'],
  ['list-item', 'button.hb-list-item', 'background-color'],
];

async function checkSurfaces(page, mode) {
  const hasTouch = mode === 'Touch';
  expect(await page.evaluate(() => matchMedia('(any-hover: hover)').matches)).toBe(!hasTouch);
  expect(await page.evaluate(() => matchMedia('(hover: hover)').matches)).toBe(mode === 'Mouse');
  for (const [block, selector, property, pseudo] of surfaces) {
    await test.step(block, async () => {
      await page.mouse.move(0, 0);
      await page.goto(block + '.html');
      // Isolate paint from navigation, native pickers and changes of checked state.
      await page.evaluate(() => {
        document.addEventListener('click', (event) => event.preventDefault());
        document
          .querySelector('select.hb-select:not(#block-select)')
          ?.addEventListener('mousedown', (event) => event.preventDefault());
      });
      const surface = page.locator('.demo-card__preview ' + selector).first();
      // Native range track pseudo-elements are not exposed by getComputedStyle.
      if (block === 'range-input')
        await surface.evaluate((el) => {
          el.value = '50';
          // Avoid unstable antialiasing where a round thumb crosses the track.
          el.style.setProperty('--hb-range-input-thumb-radius', '0');
        });
      const read = () =>
        !property
          ? surface.screenshot()
          : surface.evaluate((el, [key, part]) => getComputedStyle(el, part).getPropertyValue(key), [property, pseudo]);
      const idle = await read();
      const target = selector.endsWith('__box') ? surface.locator('..') : surface;
      if (hasTouch) {
        await target.tap();
        await page.evaluate(() => document.activeElement.blur());
      } else {
        await target.hover();
        await expect.poll(read, { message: block }).not.toEqual(idle);
        await page.mouse.move(0, 0);
      }
      await expect.poll(read, { message: block }).toEqual(idle);
    });
  }
}

test('mouse hover applies and clears on every interactive surface', async ({ page, baseURL, browserName }) => {
  await checkSurfaces(page, 'Mouse');
  if (browserName === 'chromium') {
    await test.step('primary touch pointer with a secondary mouse', async () => {
      const browser = await chromium.launch({
        args: [
          '--blink-settings=primaryHoverType=1,availableHoverTypes=3,primaryPointerType=2,availablePointerTypes=6',
        ],
      });
      try {
        const hybrid = await browser.newPage({ baseURL, reducedMotion: 'reduce' });
        await checkSurfaces(hybrid, 'Secondary mouse');
      } finally {
        await browser.close();
      }
    });
  }
});

test.describe('Touch', () => {
  test.use({ hasTouch: true });
  test('taps leave no decorative hover after blur', async ({ page }) => {
    await checkSurfaces(page, 'Touch');
  });
});

test('keyboard focus, selection and disabled paint survive pointer movement', async ({ page }) => {
  await page.goto('tabs.html');
  const selected = page.getByRole('tab', { name: 'Active', exact: true }).first();
  const disabled = page.getByRole('tab', { name: 'Disabled', exact: true }).first();
  const idle = page.getByRole('tab', { name: 'Idle', exact: true }).first();
  const color = await disabled.evaluate((el) => getComputedStyle(el).color);
  await disabled.hover();
  await expect(disabled).toHaveCSS('color', color);
  await selected.focus();
  await page.keyboard.press('ArrowRight');
  await expect(selected).toBeFocused();
  await expect(selected).toHaveCSS('outline-style', 'solid');
  await idle.hover();
  await expect(selected).not.toHaveCSS('border-bottom-color', 'rgba(0, 0, 0, 0)');
  await expect(idle).toHaveCSS('border-bottom-color', 'rgba(0, 0, 0, 0)');
});
