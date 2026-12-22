import { expect, test } from '@playwright/test';

for (const [width, height] of [
  [1280, 800],
  [320, 800],
  [320, 320],
]) {
  test(`project picker keeps search and the last action reachable at ${width}x${height}`, async ({
    page,
    browserName,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('sheet.html');
    if (width === 320) await page.getByRole('button', { name: 'Dark theme' }).click();

    const trigger = page.getByRole('button', { name: 'Choose project' });
    const picker = page.getByRole('dialog', { name: 'Choose project' });
    const title = picker.getByRole('heading', { name: 'Choose project' });
    const search = picker.getByRole('textbox', { name: 'Search projects' });
    const last = picker.getByRole('button', { name: 'WorkspaceMigrationAndArchive2026' });
    const cancel = picker.getByRole('button', { name: 'Cancel' });
    const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
    await trigger.click();
    await expect(search).toBeFocused();
    const initial = await search.boundingBox();
    const titleTop = (await title.boundingBox()).y;
    await expect(title).toBeInViewport();
    await expect(last).not.toBeInViewport();
    await cancel.scrollIntoViewIfNeeded();
    await expect(cancel).toBeInViewport({ ratio: 1 });
    const pinned = await search.boundingBox();
    if (height > 480) {
      expect(pinned.y).toBe(initial.y);
      expect((await title.boundingBox()).y).toBe(titleTop);
    } else {
      expect(pinned.y).toBeLessThan(initial.y);
      await expect(title).not.toBeInViewport();
      const panel = await picker.locator('.hb-sheet__panel').boundingBox();
      expect(pinned.y).toBeGreaterThanOrEqual(panel.y);
      expect(pinned.y).toBeLessThan(panel.y + 12);
    }
    expect((await last.boundingBox()).y).toBeGreaterThan(pinned.y + pinned.height);
    await expect(last).toBeInViewport({ ratio: 1 });
    expect(await last.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
    const close = picker.getByRole('button', { name: 'Close' });
    await cancel.press(tab);
    await expect(close).toBeFocused();
    await expect(close).toBeInViewport({ ratio: 1 });
    await close.press('Shift+' + tab);
    await expect(cancel).toBeFocused();
    await expect(cancel).toBeInViewport({ ratio: 1 });
    await cancel.click();
    await expect(trigger).toBeFocused();
    await trigger.press('Enter');
    await expect(search).toHaveValue('');
    expect((await title.boundingBox()).y).toBe(titleTop);
    await search.fill('<b>');
    await expect(picker.getByRole('status')).toHaveText('No matching projects.');
    await expect(picker.getByRole('group', { name: 'Projects' }).getByRole('button')).toHaveCount(0);
    await search.fill(' ARCHIVE ');
    await expect(picker.getByRole('group', { name: 'Projects' }).getByRole('button')).toHaveCount(1);
    await search.press(tab);
    await expect(last).toBeFocused();
    await expect(last).toHaveCSS('outline-style', 'solid');
    await last.press('Enter');
    await expect(trigger).toBeFocused();
    await expect(page.getByRole('status')).toHaveText('Current project: WorkspaceMigrationAndArchive2026');
    expect(await page.getByRole('status').evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
    await trigger.click();
    await expect(search).toHaveValue('');
    await expect(picker.getByRole('button', { name: 'Atlas' })).toBeInViewport();
    await search.fill('Atlas');
    await search.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(page.getByRole('status')).toHaveText('Current project: WorkspaceMigrationAndArchive2026');
  });
}

test('dragging between the search field and the veil keeps the sheet open', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('sheet.html');
  const trigger = page.getByRole('button', { name: 'Choose project' });
  await trigger.click();
  const picker = page.getByRole('dialog', { name: 'Choose project' });
  const search = picker.getByRole('textbox', { name: 'Search projects' });
  await search.fill('Beacon');
  const { x, y, height } = await search.boundingBox();
  await page.mouse.move(x + 60, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x - 60, y + height / 2, { steps: 5 });
  await page.mouse.up();
  await expect(picker).toBeVisible();
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('Beacon');
  await page.mouse.down();
  await page.mouse.move(x + 60, y + height / 2, { steps: 5 });
  await page.mouse.up();
  await expect(picker).toBeVisible();
  await page.mouse.click(x - 60, y + height / 2);
  await expect(trigger).toBeFocused();
});

test('the project picker announces an empty result only when the state changes', async ({ page }) => {
  await page.goto('sheet.html');
  await page.getByRole('button', { name: 'Choose project' }).click();
  const picker = page.getByRole('dialog', { name: 'Choose project' });
  const search = picker.getByRole('textbox', { name: 'Search projects' });
  const messages = await picker.getByRole('status').evaluateHandle((status) => {
    const updates = [];
    new MutationObserver(() => updates.push(status.textContent)).observe(status, { childList: true });
    return updates;
  });
  await search.pressSequentially('zzzz');
  await search.fill('Atlas');
  await search.fill('zzz');
  expect(await messages.jsonValue()).toEqual(['No matching projects.', '', 'No matching projects.']);
});

test.describe('touch project picker', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 400 }, reducedMotion: 'reduce' });

  test('insets and touch controls survive veil dismissal, Close and project selection', async ({
    page,
    browserName,
  }) => {
    await page.goto('sheet.html');
    if (browserName === 'chromium') {
      const session = await page.context().newCDPSession(page);
      await session.send('Emulation.setSafeAreaInsetsOverride', { insets: { bottom: 24, left: 20, right: 16 } });
    }
    const trigger = page.getByRole('button', { name: 'Choose project' });
    const picker = page.getByRole('dialog', { name: 'Choose project' });
    await trigger.tap();
    const content = picker.locator('.hb-sheet__content');
    if (browserName === 'chromium') {
      await expect(content).toHaveCSS('padding-bottom', '24px');
      await expect(content).toHaveCSS('padding-left', '20px');
      await expect(content).toHaveCSS('padding-right', '16px');
    }
    await expect(picker.locator('.hb-sheet__panel')).toHaveCSS('transition-duration', '0s');
    expect(
      await content.evaluate((node) =>
        [...node.querySelectorAll('input,button')].every(
          (control) => control.offsetHeight >= 44 && control.offsetWidth >= 44
        )
      )
    ).toBe(true);
    await page.touchscreen.tap(150, 8);
    await expect(trigger).toBeFocused();
    await trigger.tap();
    await picker.getByRole('button', { name: 'Close' }).tap();
    await expect(trigger).toBeFocused();
    await trigger.tap();
    await picker.getByRole('button', { name: 'Beacon' }).tap();
    await expect(page.getByRole('status')).toHaveText('Current project: Beacon');
  });
});
