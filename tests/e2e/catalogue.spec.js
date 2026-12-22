import { expect, test } from '@playwright/test';

test.use({ hasTouch: true });

test('catalogue links load local assets, unique IDs and named controls', async ({ page, baseURL }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== new URL(baseURL).origin) errors.push(request.url());
  });
  page.on('requestfailed', (request) => errors.push(request.url()));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });

  await page.goto('./');
  const nav = page.getByRole('navigation', { name: 'Blocks' });
  expect(
    await nav
      .getByRole('link')
      .evaluateAll((links) => links.every((a) => Math.min(a.offsetWidth, a.offsetHeight) >= 44))
  ).toBe(true);
  const links = page.getByRole('main').getByRole('link');
  const paths = await links.evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')));
  expect(new Set(paths).size).toBe(37); // Foundation plus 36 blocks.
  for (const path of paths) {
    await test.step(path, async () => {
      await page.goto(path);
      await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('href', path);
      const ids = await page.locator('[id]').evaluateAll((nodes) => nodes.map((node) => node.id));
      expect(new Set(ids).size).toBe(ids.length);
      if (path === './icon.html') {
        const button = page.getByRole('button', { name: 'Star', exact: true });
        const box = await button.boundingBox();
        expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
        const svg = button.locator('svg.hb-icon');
        await expect(svg).toHaveAttribute('aria-hidden', 'true');
        await expect(svg.locator('path')).toHaveCSS('fill', await button.evaluate((el) => getComputedStyle(el).color));
      }
    });
  }

  await page.setViewportSize({ width: 320, height: 600 });
  await page.getByRole('button', { name: 'Dark theme' }).click();
  await page.getByRole('combobox', { name: 'Browse' }).selectOption({ label: 'list-item' });
  await expect(page).toHaveURL(new URL('list-item.html', baseURL).href);
  await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('combobox', { name: 'Find a person' })).toBeVisible();
  expect(errors).toEqual([]);
});
