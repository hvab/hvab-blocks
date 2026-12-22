import { expect, test } from '@playwright/test';

test('command and folder search use titles and announce each file action once', async ({ page }) => {
  await page.goto('popover.html');
  const trigger = page.getByRole('button', { name: 'File actions' });
  const search = page.getByRole('searchbox', { name: 'Filter file actions' });
  const folders = page.getByRole('searchbox', { name: 'Filter folders' });
  const details = page.locator('dl[aria-label="File details"]');
  const status = page.locator('[data-file-result]');
  await status.evaluate((status) => {
    let count = 0;
    new MutationObserver((updates) => {
      count += updates.length;
      status.dataset.updates = String(count);
    }).observe(status, { childList: true, subtree: true, characterData: true });
  });

  await expect(details).toBeHidden();
  await trigger.press('Enter');
  for (const query of ['size', '→', '<img src=x>']) {
    await search.fill(query);
    await expect(page.getByRole('dialog', { name: 'File actions' }).getByRole('status')).toHaveText('No matches.');
    await expect(page.getByRole('menu', { name: 'File commands' }).getByRole('menuitem')).toHaveCount(0);
  }
  await search.fill('show');
  await search.press('ArrowDown');
  await expect(search).toBeFocused();
  await expect(search).toHaveAttribute('aria-activedescendant', 'file-details');
  await expect(page.getByRole('menuitem', { name: /Show details/ })).toHaveCSS('outline-style', 'solid');
  await search.press('Enter');
  await expect(trigger).toBeFocused();
  await expect(status).toHaveAttribute('data-updates', '1');
  await expect(details).toBeVisible();
  await expect(details.locator('dt')).toHaveText(['Name', 'Type', 'Size', 'Folder', 'Document ID']);
  await expect(details.locator('dd')).toHaveText(['Quarterly report.pdf', 'PDF document', '248 KB', 'Inbox', /Shared/]);

  await trigger.press('ArrowDown');
  await search.fill('move');
  const move = page.getByRole('menuitem', { name: 'Move to folder' });
  expect((await move.boundingBox()).height).toBe((await trigger.boundingBox()).height);
  await search.press('ArrowDown');
  await search.press('ArrowRight');
  await expect(folders).toBeFocused();
  await folders.fill('team');
  await expect(page.getByRole('menu', { name: 'Destination folders' }).getByRole('menuitem')).toHaveCount(0);
  await folders.fill('PRO');
  await folders.press('ArrowDown');
  await folders.press('Enter');
  await expect(status).toHaveText('Moved Quarterly report.pdf to Projects.');
  await expect(status).toHaveAttribute('data-updates', '2');
  await expect(details.getByText('Projects', { exact: true })).toBeVisible();
  await trigger.click();
  await page.getByRole('menuitem', { name: /Show details/ }).click();
  await expect(details.getByText('Projects', { exact: true })).toBeVisible();
  await expect(status).toHaveAttribute('data-updates', '3');
  await trigger.click();
  await page.getByRole('menuitem', { name: 'Duplicate file' }).click();
  await expect(status).toHaveText('Created Quarterly report (copy 1).pdf in Projects.');
  await expect(status).toHaveAttribute('data-updates', '4');
});

test('clicking a search label keeps the corresponding menu open and focuses its field', async ({ page }) => {
  await page.goto('popover.html');
  await page.getByRole('button', { name: 'File actions' }).click();
  for (const name of ['Filter file actions', 'Filter folders']) {
    if (name === 'Filter folders') await page.getByRole('menuitem', { name: 'Move to folder' }).click();
    await page.getByText(name, { exact: true }).click();
    const search = page.getByRole('searchbox', { name });
    await expect(search).toBeFocused();
    await search.fill('test');
    await page.getByRole('button', { name: 'Clear' }).click();
    await expect(search).toBeFocused();
    await expect(search).toHaveValue('');
  }
});

test('file properties stack by container width and wrap the identifier beside the label', async ({ page }) => {
  await page.goto('popover.html');
  await page.getByRole('button', { name: 'File actions' }).click();
  await page.getByRole('menuitem', { name: /Show details/ }).click();
  const details = page.locator('dl[aria-label="File details"]');
  const firstValue = details.locator('dd').first();
  await firstValue.evaluate((value) => {
    const alias = value.cloneNode();
    alias.textContent = 'Report.pdf';
    value.after(alias);
  });
  for (const width of [560, 220, 560]) {
    await details.evaluate((list, width) => (list.parentElement.style.inlineSize = width + 'px'), width);
    const term = await details.locator('dt').first().boundingBox();
    const value = await firstValue.boundingBox();
    const alias = await details.getByText('Report.pdf', { exact: true }).boundingBox();
    expect(alias.x).toBe(value.x);
    expect(alias.y).toBeGreaterThanOrEqual(value.y + value.height);
    if (width === 220) {
      expect(value.y).toBeGreaterThanOrEqual(term.y + term.height);
      expect(value.x).toBe(term.x);
    } else {
      expect(value.x).toBeGreaterThanOrEqual(term.x + term.width);
      expect(value.y).toBe(term.y);
    }
    const text = await details.locator('.hb-definition-list__text').boundingBox();
    const label = await details.getByText('Shared').boundingBox();
    expect(text.height).toBeGreaterThan(term.height);
    expect(text.x + text.width).toBeLessThan(label.x);
    expect(label.x + label.width).toBeLessThanOrEqual(term.x + width);
  }
});

test('More keeps the selected tab and moves focus when the focused row stops overflowing', async ({ page }) => {
  await page.goto('tabs.html');
  const more = page.getByRole('button', { name: 'More', exact: true });
  const workspace = page.locator('#workspace-sections');
  const menu = page.getByRole('menu', { name: 'More sections' });
  const issues = workspace.getByRole('tab', { name: 'Issues 0' });
  await workspace.evaluate((el) => (el.style.inlineSize = '170px'));
  await expect(issues).toBeHidden();
  await more.press('ArrowDown');
  const item = menu.getByRole('menuitem', { name: 'Issues 0' });
  await expect(item).toBeFocused();
  await expect(item).toHaveClass('hb-list-item');
  expect((await item.boundingBox()).height).toBe((await more.boundingBox()).height);
  await item.press('End');
  const disabled = menu.getByRole('menuitem', { name: 'Archive' });
  await expect(disabled).toBeDisabled();
  await page.keyboard.press('Enter');
  await expect(disabled).toBeFocused();
  await expect(workspace.getByRole('tab', { name: 'Overview', selected: true })).toBeVisible();
  await item.click();
  await expect(issues).toBeFocused();
  await expect(issues).toHaveAttribute('aria-selected', 'true');
  await more.press('ArrowDown');
  const overview = menu.getByRole('menuitem', { name: 'Overview' });
  await expect(overview).toBeFocused();
  await workspace.evaluate((el) => (el.style.inlineSize = '420px'));
  await expect(menu).toBeHidden();
  await expect(more).toBeFocused();
  await workspace.evaluate((el) => (el.style.inlineSize = '100%'));
  await expect(more).toBeHidden();
  await expect(issues).toBeFocused();
  await expect(issues).toHaveAttribute('aria-selected', 'true');
  await expect(workspace.getByRole('tabpanel', { name: 'Issues 0' })).toBeVisible();
});

test.describe('touch catalogue', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 740 }, reducedMotion: 'reduce' });

  test('tap through the folder menu at 320px without clipping rows or details', async ({ page }) => {
    await page.goto('popover.html');
    await page.getByRole('button', { name: 'Dark theme' }).tap();
    const trigger = page.getByRole('button', { name: 'File actions' });
    await trigger.tap();
    await page.getByRole('menuitem', { name: 'Move to folder' }).tap();
    const rows = page.locator('.file-menu').getByRole('menuitem');
    await expect(rows).toHaveCount(6);
    for (const row of await rows.all()) {
      const bounds = await row.boundingBox();
      expect(bounds.width).toBeGreaterThanOrEqual(44);
      expect(bounds.height).toBeGreaterThanOrEqual(44);
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
    }
    await page.getByRole('menuitem', { name: /Projects/ }).tap();
    await trigger.tap();
    await page.getByRole('menuitem', { name: /Show details/ }).tap();
    const details = page.locator('dl[aria-label="File details"]');
    await expect(details.getByText('Projects', { exact: true })).toBeVisible();
    expect(await details.evaluate((list) => list.scrollWidth <= list.clientWidth)).toBe(true);
  });
});

for (const [path, name] of [
  ['popover.html', 'File actions'],
  ['tabs.html', 'More'],
]) {
  test(`${name} dismisses on Escape after a click and toggles from inside its menu`, async ({ page }) => {
    await page.goto(path);
    const trigger = page.getByRole('button', { name, exact: true });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
    await trigger.press('ArrowDown');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  });
}
