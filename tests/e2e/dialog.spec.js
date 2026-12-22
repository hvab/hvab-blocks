import { expect, test } from '@playwright/test';

test('Escape dismisses one named level and returns focus to each trigger', async ({ page }) => {
  await page.goto('dialog.html');
  const opener = page.getByRole('button', { name: 'Organize project' });
  const dialog = page.getByRole('dialog', { name: 'Organize project' });
  const move = dialog.getByRole('button', { name: 'Move project' });
  const menu = dialog.getByRole('menu', { name: 'Move project' });
  const team = menu.getByRole('menuitem', { name: 'Team folders' });
  const submenu = menu.getByRole('menu', { name: 'Team folders' });
  await expect(opener).toHaveAttribute('aria-haspopup', 'dialog');
  await opener.press('Enter');
  await expect(move).toBeFocused();
  await expect(move).toHaveAttribute('aria-haspopup', 'menu');
  await move.press('ArrowDown');
  await expect(team).toBeFocused();
  await expect(team).toHaveAttribute('aria-haspopup', 'menu');
  await team.press('ArrowRight');
  await expect(submenu.getByRole('menuitem', { name: 'Design' })).toBeFocused();
  await expect(team).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(submenu).toBeHidden();
  await expect(team).toHaveAttribute('aria-expanded', 'false');
  await expect(team).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(move).toHaveAttribute('aria-expanded', 'false');
  await expect(move).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test('two consecutive Escape presses leave the dialog open with focus on the menu trigger', async ({ page }) => {
  await page.goto('dialog.html');
  await page.getByRole('button', { name: 'Organize project' }).click();
  const dialog = page.getByRole('dialog', { name: 'Organize project' });
  const move = dialog.getByRole('button', { name: 'Move project' });
  await move.click();
  await dialog.getByRole('menuitem', { name: 'Team folders' }).click();
  await expect(dialog.getByRole('menu')).toHaveCount(2);
  // An intervening page evaluation can renew user activation and mask a non-cancelable cancel event.
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('menu')).toHaveCount(0);
  await expect(move).toBeFocused();
});

test('double clicking Move project toggles the same trigger twice', async ({ page }) => {
  await page.goto('dialog.html');
  await page.getByRole('button', { name: 'Organize project' }).click();
  const dialog = page.getByRole('dialog', { name: 'Organize project' });
  const move = dialog.getByRole('button', { name: 'Move project' });
  for (const viewport of [
    { width: 1280, height: 800 },
    { width: 320, height: 320 },
    { width: 640, height: 280 },
  ]) {
    await page.setViewportSize(viewport);
    await move.dblclick();
    await expect(dialog.getByRole('menu')).toHaveCount(0);
    await expect(move).toBeFocused();
    await expect(dialog.getByRole('status')).toHaveText('Folder: Inbox');
  }
});

test('Tab exits the menus in both directions inside the modal and preserves the choice', async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 400 });
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await page.goto('dialog.html');
  const opener = page.getByRole('button', { name: 'Organize project' });
  const dialog = page.getByRole('dialog', { name: 'Organize project' });
  const move = dialog.getByRole('button', { name: 'Move project' });
  const close = dialog.getByRole('button', { name: 'Close' });
  const done = dialog.getByRole('button', { name: 'Done' });
  const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await opener.click();
  await move.press('Enter');
  await page.keyboard.press('Enter');
  await page.keyboard.press('ArrowUp');
  const research = dialog.getByRole('menuitem', { name: 'Research' });
  await expect(research).toBeFocused();
  await expect(research).toBeInViewport({ ratio: 1 });
  await expect(research).toHaveCSS('outline-style', 'solid');
  await research.press('Enter');
  await expect(dialog.getByRole('status')).toHaveText('Folder: Research');
  await expect(move).toBeFocused();
  await move.click();
  await dialog.getByRole('menuitem', { name: 'Team folders' }).click();
  await page.keyboard.press(tab);
  await expect(dialog.getByRole('menu')).toHaveCount(0);
  await expect(done).toBeFocused();
  await done.press(tab);
  await expect(close).toBeFocused();
  await close.press('Shift+' + tab);
  await expect(done).toBeFocused();
  await move.press('ArrowUp');
  await expect(dialog.getByRole('menuitem', { name: 'Inbox' })).toBeFocused();
  await page.keyboard.press('Shift+' + tab);
  await expect(close).toBeFocused();
  await close.click();
  await expect(opener).toBeFocused();
  await opener.click();
  await expect(dialog.getByRole('status')).toHaveText('Folder: Research');
  await move.click();
  await page.mouse.click(4, 4);
  await expect(move).toBeFocused();
  await expect(dialog.getByRole('menu')).toHaveCount(0);
  await dialog.getByRole('status').click();
  await page.keyboard.press('Shift+' + tab);
  await expect(done).toBeFocused();
  await done.click();
  await expect(opener).toBeFocused();
});

test.describe('touch menus', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 480 } });

  test('each trigger toggles its branch and tapping a folder commits only that command', async ({ page }) => {
    await page.goto('dialog.html');
    await page.getByRole('button', { name: 'Dark theme' }).tap();
    await page.getByRole('button', { name: 'Organize project' }).tap();
    const dialog = page.getByRole('dialog', { name: 'Organize project' });
    const move = dialog.getByRole('button', { name: 'Move project' });
    const team = dialog.getByRole('menuitem', { name: 'Team folders' });
    await move.tap();
    await team.tap();
    await expect(dialog.getByRole('menu')).toHaveCount(2);
    await team.tap();
    await expect(dialog.getByRole('menu')).toHaveCount(1);
    await move.tap();
    await expect(dialog.getByRole('menu')).toHaveCount(0);
    await move.tap();
    await team.tap();
    for (const item of await dialog.getByRole('menuitem').all()) {
      const rect = await item.boundingBox();
      expect(Math.min(rect.width, rect.height)).toBeGreaterThanOrEqual(44);
    }
    await dialog.getByRole('menuitem', { name: 'Design' }).tap();
    await expect(dialog.getByRole('status')).toHaveText('Folder: Design');
    await expect(move).toBeFocused();
  });
});

test('native close requests dismiss one menu at a time before the dialog', async ({ page }) => {
  await page.goto('dialog.html');
  const opener = page.getByRole('button', { name: 'Organize project' });
  const dialog = page.getByRole('dialog', { name: 'Organize project' });
  const move = dialog.getByRole('button', { name: 'Move project' });
  const team = dialog.getByRole('menuitem', { name: 'Team folders' });
  await opener.click();
  await move.click();
  await team.click();
  for (const trigger of [team, move]) {
    await dialog.evaluate((panel) => panel.requestClose());
    await expect(dialog).toBeVisible();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  }
  await dialog.evaluate((panel) => panel.requestClose());
  await expect(opener).toBeFocused();
  await opener.click();
  await expect(dialog.getByRole('menu')).toHaveCount(0);

  await move.click();
  await team.click();
  await dialog.evaluate((panel) => panel.close());
  await opener.click();
  await expect(move).toBeFocused();
  await expect(move).toHaveAttribute('aria-expanded', 'false');
  await expect(dialog.getByRole('menu')).toHaveCount(0);
});
