import { expect, test } from '@playwright/test';

test('hover delay, cancellation, one hint and the exact 300 ms boundary', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
  await page.goto('tooltip.html');
  const tools = page.getByRole('group', { name: 'Text formatting' });
  const bold = tools.getByRole('button', { name: 'Bold' });
  const italic = tools.getByRole('button', { name: 'Italic' });
  const hint = tools.getByRole('tooltip');
  await bold.hover();
  await page.clock.runFor(499);
  await expect(hint).toHaveCount(0);
  await page.mouse.move(0, 0);
  await page.clock.runFor(500);
  await expect(hint).toHaveCount(0);
  await bold.hover();
  await page.keyboard.press('Escape');
  await page.clock.runFor(500);
  await expect(hint).toHaveCount(0);
  await italic.hover();
  await page.clock.runFor(499);
  await expect(hint).toHaveCount(0);
  await page.clock.runFor(1);
  await expect(hint).toHaveText('Toggle italics');
  await hint.hover();
  await expect(hint).toBeVisible();
  await bold.hover();
  await expect(hint).toHaveText('Toggle bold');
  await page.mouse.move(0, 0);
  await expect(hint).toHaveCount(0);
  await page.clock.runFor(299);
  await italic.hover();
  await expect(hint).toHaveText('Toggle italics');
  await page.mouse.move(0, 0);
  await page.clock.runFor(300);
  await bold.hover();
  await expect(hint).toHaveCount(0);
  await page.clock.runFor(200);
  await bold.click();
  await expect(bold).toHaveAttribute('aria-pressed', 'true');
  await page.clock.runFor(299);
  await expect(hint).toHaveCount(0);
  await page.clock.runFor(1);
  await expect(hint).toHaveText('Toggle bold');
  await page.keyboard.press('Escape');
  await expect(hint).toHaveCount(0);
});

test('keyboard hints follow focus immediately and dismissal keeps button state', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.goto('tooltip.html');
  await page.getByRole('button', { name: 'Dark theme' }).click();
  const tools = page.getByRole('group', { name: 'Text formatting' });
  const bold = tools.getByRole('button', { name: 'Bold' });
  const italic = tools.getByRole('button', { name: 'Italic' });
  const hint = tools.getByRole('tooltip');
  const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await italic.press('Shift+' + tab);
  await expect(bold).toBeFocused();
  await expect(hint).toHaveText('Toggle bold');
  await expect(bold).toHaveAccessibleDescription('Toggle bold');
  await bold.press(tab);
  await expect(italic).toBeFocused();
  await expect(hint).toHaveText('Toggle italics');
  await italic.press('Space');
  await expect(italic).toHaveCSS('outline-style', 'solid');
  await italic.press('Escape');
  await expect(italic).toBeFocused();
  await expect(italic).toHaveAttribute('aria-pressed', 'true');
  await expect(hint).toHaveCount(0);
  await italic.press('Shift+' + tab);
  await expect(hint).toHaveText('Toggle bold');
  await bold.press('Shift+' + tab);
  await expect(hint).toHaveCount(0);
});

test.describe('touch formatting', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 480 } });

  test('all icons have named, tappable buttons and no remote image dependency', async ({ page, baseURL }) => {
    const remote = [];
    page.on('request', (request) => {
      if (new URL(request.url()).origin !== new URL(baseURL).origin) remote.push(request.url());
    });
    await page.goto('tooltip.html');
    const tools = page.getByRole('group', { name: 'Text formatting' });
    for (const name of ['Bold', 'Italic', 'Underline']) {
      const button = tools.getByRole('button', { name, exact: true });
      const rect = await button.boundingBox();
      expect(Math.min(rect.width, rect.height)).toBeGreaterThanOrEqual(44);
      await expect(button.locator('svg.hb-icon')).toHaveAttribute('aria-hidden', 'true');
      await button.tap();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(tools.getByRole('tooltip')).toHaveCount(0);
    }
    await page.touchscreen.tap(5, 5);
    await expect(tools.getByRole('tooltip')).toHaveCount(0);
    expect(remote).toEqual([]);
  });
});
