import { expect, test } from '@playwright/test';

const csv = { name: 'orders.csv', type: 'text/csv' };
const picker = (page) => page.getByLabel('Choose a CSV file');

function drag(page, event, files, textType) {
  return picker(page).evaluate(
    (input, { event, files, textType }) => {
      const dataTransfer = new DataTransfer();
      for (const file of files) dataTransfer.items.add(new File(['a,b'], file.name, { type: file.type }));
      if (textType) dataTransfer.setData(textType, 'https://example.org/');
      const dragEvent = new DragEvent(event, { dataTransfer, bubbles: true, cancelable: true });
      input.dispatchEvent(dragEvent);
      return dragEvent.defaultPrevented;
    },
    { event, files, textType }
  );
}

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-01T12:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T12:01:00Z'));
  await page.goto('drop-zone.html');
});

test('keyboard picker reports a bad name as text and can reselect the same file', async ({ page, browserName }) => {
  const input = picker(page);
  const zone = page.locator('.hb-drop-zone');
  const progress = page.getByRole('progressbar', { name: 'CSV import' });
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('checkbox', { name: 'Disable import' }).focus();
  // Option+Tab includes native controls in macOS WebKit keyboard navigation.
  await page.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
  await expect(input).toBeFocused();
  await expect(input).toHaveAccessibleName('Choose a CSV file');
  await expect(zone).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await (await chooser).setFiles({ name: '<img>.txt', mimeType: 'text/plain', buffer: Buffer.from('a,b') });
  await expect(page.getByRole('alert')).toHaveText('<img>.txt is not a CSV file.');
  await expect(page.getByRole('alert').locator('img')).toHaveCount(0);
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(input).toHaveAccessibleDescription(/is not a CSV file/);
  await expect(progress).toBeHidden();

  const file = { name: 'Order.CsV', mimeType: '', buffer: Buffer.from('a,b') };
  await input.setInputFiles(file);
  await expect(input).toHaveValue('');
  await expect(input).not.toHaveAttribute('aria-invalid');
  await expect(page.getByRole('alert')).toBeEmpty();
  await expect(progress).toBeVisible();
  await page.clock.runFor(800);
  await expect(progress).toHaveAttribute('aria-valuenow', '50');
  await expect(progress).toHaveCSS('--hb-progress-value', '50%');
  await page.clock.runFor(800);
  await expect(progress).toHaveAttribute('aria-valuenow', '100');
  await expect(page.getByRole('status')).toHaveText('Simulation complete for Order.CsV.');
  await input.setInputFiles(file);
  await expect(progress).toHaveAttribute('aria-valuenow', '0');
  await expect(page.getByRole('status')).toContainText('Simulating');
});

test('file drag previews, exit, drop validation and successful recovery', async ({ page }) => {
  const zone = page.locator('.hb-drop-zone');
  const input = picker(page);
  const bad = { name: 'wrong.txt', type: 'text/plain' };
  await zone.evaluate((element) => {
    element.style.setProperty('--hb-drop-zone-border-color', 'red');
    element.style.setProperty('--hb-drop-zone-border-color-valid', 'lime');
  });
  await expect(zone).toHaveCSS('border-color', 'rgb(255, 0, 0)');
  expect(await drag(page, 'dragenter', [csv])).toBe(true);
  await expect(zone).toHaveCSS('border-color', 'rgb(0, 255, 0)');
  await expect(zone).toHaveText(/Drop to import/);
  await drag(page, 'dragleave', [csv]);
  await expect(zone).not.toHaveAttribute('data-drag');
  await expect(zone).toHaveCSS('border-style', 'dashed');

  expect(await drag(page, 'dragover', [csv, bad])).toBe(true);
  await expect(zone).toHaveAttribute('data-drag', 'invalid');
  await expect(zone).toContainText('Choose only one CSV file.');
  await expect(zone).toHaveCSS('border-style', 'solid');
  expect(await drag(page, 'drop', [csv, bad])).toBe(true);
  await expect(zone).not.toHaveAttribute('data-drag');
  await expect(page.getByRole('alert')).toHaveText('Choose only one CSV file.');

  await drag(page, 'dragover', [bad]);
  await expect(zone).not.toHaveAttribute('data-drag');
  await drag(page, 'drop', [bad]);
  await expect(page.getByRole('alert')).toHaveText('wrong.txt is not a CSV file.');
  await drag(page, 'dragover', [csv]);
  await expect(zone).toHaveCSS('border-color', 'rgb(0, 255, 0)');
  await drag(page, 'dragleave', [csv]);
  const file = { name: '<b>Orders.CSV', type: '' };
  await drag(page, 'dragover', [file]);
  await expect(zone).not.toHaveAttribute('data-drag');
  await drag(page, 'drop', [file]);
  await expect(input).not.toHaveAttribute('aria-invalid');
  await expect(page.getByRole('alert')).toBeEmpty();
  await page.clock.runFor(1600);
  await expect(page.getByRole('status')).toHaveText('Simulation complete for <b>Orders.CSV.');
});

test('ignores text and links, disabling cancels work and prevents both paths', async ({ page }) => {
  const toggle = page.getByText('Disable import', { exact: true });
  const zone = page.locator('.hb-drop-zone');
  for (const type of ['text/plain', 'text/uri-list']) {
    expect(await drag(page, 'dragover', [], type)).toBe(false);
    await expect(zone).not.toHaveAttribute('data-drag');
    expect(await drag(page, 'drop', [], type)).toBe(false);
    await expect(page.getByRole('alert')).toBeEmpty();
  }
  await drag(page, 'drop', [csv]);
  await expect(page.getByRole('progressbar')).toBeVisible();
  await toggle.click();
  await expect(picker(page)).toBeDisabled();
  await expect(zone).toContainText('Import disabled.');
  await drag(page, 'dragover', [csv]);
  await expect(zone).not.toHaveAttribute('data-drag');
  expect(await drag(page, 'drop', [csv])).toBe(true);
  await page.clock.runFor(2000);
  await expect(page.getByRole('status')).toBeEmpty();
  await expect(page.getByRole('progressbar')).toBeHidden();
  await toggle.click();
  await expect(picker(page)).toBeEnabled();
  await drag(page, 'drop', [csv]);
  await expect(page.getByRole('progressbar')).toBeVisible();
});

test('history navigation and reload keep the picker in sync with Disable import', async ({ page }) => {
  const toggle = page.getByRole('checkbox', { name: 'Disable import' });
  const input = picker(page);
  await page.getByText('Disable import', { exact: true }).click();
  await page.goto('list-item.html');
  await page.goBack();
  await expect(toggle).toBeChecked();
  await expect(input).toBeDisabled();
  await expect(input).toHaveAccessibleDescription('Import disabled.');
  await drag(page, 'drop', [csv]);
  await expect(page.getByRole('progressbar')).toBeHidden();
  await expect(page.getByRole('status')).toBeEmpty();

  await page.reload();
  const restored = await toggle.isChecked();
  await expect(input).toBeEnabled({ enabled: !restored });
  await expect(input).toHaveAccessibleDescription(restored ? 'Import disabled.' : 'Or drop one CSV file here.');
});

test.describe('touch layout', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });

  test('dark scheme, long names, target sizes and forced colors', async ({ page }) => {
    await page.getByRole('button', { name: 'Dark theme' }).tap();
    await expect(page.locator('html')).toHaveAttribute('data-color-scheme', 'dark');
    for (const target of [picker(page), page.locator('.csv-import .hb-checkbox')]) {
      const size = await target.boundingBox();
      expect(size.height).toBeGreaterThanOrEqual(44);
      expect(size.width).toBeGreaterThanOrEqual(44);
    }
    const chooser = page.waitForEvent('filechooser');
    await picker(page).tap();
    await (
      await chooser
    ).setFiles({ name: 'orders'.repeat(25) + '.txt', mimeType: 'text/plain', buffer: Buffer.from('x') });
    const alert = page.getByRole('alert');
    await expect(alert).toContainText('is not a CSV file');
    expect(await alert.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    await drag(page, 'dragover', [csv]);
    await expect(page.locator('.hb-drop-zone')).toHaveCSS('border-style', 'solid');
    await expect(page.locator('.hb-drop-zone')).toContainText('Drop to import.');
    await drag(page, 'drop', [csv]);
    await page.clock.runFor(800);
    const progress = page.getByRole('progressbar');
    const fill = progress.locator('.hb-progress__item');
    await expect(fill).toHaveCSS('transition-duration', '0s, 0s');
    expect((await fill.boundingBox()).width).toBeCloseTo((await progress.boundingBox()).width / 2, 1);
  });
});
