import { expect, test } from '@playwright/test';

const person = (page) => page.getByRole('combobox', { name: 'Find a person' });
const people = (page) => page.getByRole('listbox', { name: 'People' });

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:01:00Z'));
  await page.goto('list-item.html');
});

test('loading, keyboard navigation and pagination keep a valid active descendant', async ({ page }) => {
  const field = person(page);
  const status = page.getByRole('status');
  const options = people(page).getByRole('option');
  await field.fill('@example');
  await expect(status).toHaveCount(1);
  await expect(status).toHaveText('Loading people…');
  await expect(field).toHaveAttribute('aria-busy', 'true');
  await expect(field).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.hb-spin')).toBeVisible();
  await page.clock.runFor(400);
  await expect(field).toHaveAttribute('aria-expanded', 'true');
  await expect(options).toHaveCount(4);
  await expect(field).not.toHaveAttribute('aria-activedescendant');

  await field.press('ArrowUp');
  const fourth = options.nth(3);
  await expect(fourth).toBeInViewport();
  await expect(fourth).toHaveAttribute('aria-selected', 'true');
  await expect(field).toHaveAttribute('aria-activedescendant', await fourth.getAttribute('id'));
  await expect(page.locator('.hb-spin')).toBeVisible();
  await expect(field).not.toHaveAttribute('aria-busy');
  await expect(status).toContainText('4 people');
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('@example');
  await field.press('ArrowDown');
  await expect(field).toHaveAttribute('aria-activedescendant', await fourth.getAttribute('id'));
  await expect(fourth).toHaveAttribute('aria-selected', 'true');
  await page.clock.runFor(400);
  await expect(options).toHaveCount(8);
  await field.press('ArrowDown');
  await expect(field).toHaveAttribute('aria-activedescendant', await options.nth(4).getAttribute('id'));
  await expect(field).toHaveValue('@example');
  await field.press('Enter');
  await expect(field).toHaveValue('Edsger Dijkstra');
  await expect(field).toBeFocused();
  await expect(field).not.toHaveAttribute('aria-activedescendant');
  await expect(people(page)).toBeHidden();
});

test('a new query starts at the top without loading an extra page', async ({ page }) => {
  const field = person(page);
  const list = people(page);
  const options = list.getByRole('option');
  await field.fill('@');
  await field.evaluate((node) => node.scrollIntoView({ block: 'center' }));
  await page.clock.runFor(400);
  await expect(options).toHaveCount(4);
  await list.evaluate((node) => {
    node.scrollTop = node.scrollHeight;
  });
  await expect(page.locator('.hb-spin')).toBeVisible();
  await page.clock.runFor(400);
  await expect(options).toHaveCount(8);
  expect(await list.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);

  await field.fill('@example');
  await page.clock.runFor(400);
  await expect(list).toHaveJSProperty('scrollTop', 0);
  await expect(options.first()).toBeInViewport({ ratio: 1 });
  await page.clock.runFor(400);
  await expect(options).toHaveCount(4);
  await expect(page.locator('.hb-spin')).toBeHidden();
});

test('one live message per state, literal input and late results after leaving', async ({ page }) => {
  const field = person(page);
  const status = page.getByRole('status');
  const messages = await status.evaluateHandle((element) => {
    const updates = [];
    new MutationObserver(() => updates.push(element.textContent)).observe(element, { childList: true });
    return updates;
  });
  await field.fill('a');
  await field.fill('<img>');
  await page.clock.runFor(400);
  await expect(status).toHaveText('No matches for “<img>”.');
  await expect(status.locator('img')).toHaveCount(0);
  expect(await messages.jsonValue()).toEqual(['Loading people…', 'No matches for “<img>”.']);
  for (const key of ['Escape', 'Tab', 'Shift+Tab']) {
    await field.fill('grace@');
    await field.press(key);
    if (key === 'Escape') await expect(field).toBeFocused();
    else await expect(field).not.toBeFocused();
    await page.clock.runFor(800);
    await expect(field).toHaveValue('grace@');
    await expect(field).toHaveAttribute('aria-expanded', 'false');
    await expect(field).not.toHaveAttribute('aria-activedescendant');
    await expect(people(page)).toBeHidden();
    await expect(status).toBeEmpty();
  }
});

test('pointer selection while loading and outside dismissal preserve the right value', async ({ page }) => {
  const field = person(page);
  await field.fill('@');
  await page.clock.runFor(400);
  await people(page).evaluate((list) => {
    list.scrollTop = list.scrollHeight;
  });
  await expect(page.locator('.hb-spin')).toBeVisible();
  await people(page)
    .getByRole('option', { name: /Donald Knuth/ })
    .click();
  await expect(field).toBeFocused();
  await page.clock.runFor(400);
  await expect(field).toHaveValue('Donald Knuth');
  await expect(people(page)).toBeHidden();
  await field.fill('grace@');
  await page.clock.runFor(400);
  await field.press('ArrowDown');
  await field.press('Escape');
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('grace@');
  await expect(people(page)).toBeHidden();
  await field.press('ArrowDown');
  await page.clock.runFor(400);
  await expect(people(page).getByRole('option')).toHaveCount(1);
  await page.getByRole('heading', { name: 'Autocomplete' }).click();
  await expect(people(page)).toBeHidden();
  await expect(field).toHaveValue('grace@');
});

test('a taller list loads enough results to allow scrolling without a keyboard', async ({ page }) => {
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '24px';
  });
  await person(page).fill('@');
  await page.clock.runFor(400);
  const list = people(page);
  await expect(list.getByRole('option')).toHaveCount(4);
  expect(await list.evaluate((el) => el.clientHeight === el.scrollHeight)).toBe(true);
  await expect(page.locator('.hb-spin')).toBeVisible();
  await page.clock.runFor(400);
  await expect(list.getByRole('option')).toHaveCount(8);
  expect(await list.evaluate((el) => el.clientHeight < el.scrollHeight)).toBe(true);
  await list.getByRole('option', { name: /Grace Hopper/ }).click();
  await expect(person(page)).toHaveValue('Grace Hopper');
});

test.describe('touch', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 640 }, reducedMotion: 'reduce', forcedColors: 'active' });

  test('a narrow lookup keeps visible focus and a tappable option in dark mode', async ({ page }) => {
    await page.getByRole('button', { name: 'Dark theme' }).tap();
    const field = person(page);
    await field.fill('ada@');
    await expect(page.locator('.hb-spin')).toHaveCSS('animation-name', 'none');
    await page.clock.runFor(400);
    const row = people(page).getByRole('option', { name: /Ada Lovelace/ });
    await field.press('ArrowDown');
    await expect(field).toHaveCSS('outline-style', 'solid');
    await expect(row).toHaveCSS('outline-style', 'solid');
    for (const element of [field, row]) {
      const box = await element.boundingBox();
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x + box.width).toBeLessThanOrEqual(320);
    }
    await row.tap();
    await expect(field).toBeFocused();
    await expect(field).toHaveValue('Ada Lovelace');
    await expect(people(page)).toBeHidden();
  });
});
