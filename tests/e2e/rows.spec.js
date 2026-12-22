import { expect, test } from '@playwright/test';

test('parent overrides win for every size and heading without changing neighbouring rows', async ({ page }) => {
  await page.goto('list-item.html');
  const defaults = page.getByRole('region', { name: 'Defaults' });
  const overrides = page.getByRole('region', { name: 'Parent overrides' });

  function geometry(group) {
    return group.locator('.hb-list-item').evaluateAll((rows) =>
      rows.map((row) => {
        const style = getComputedStyle(row);
        return [row.offsetHeight, parseFloat(style.paddingInlineStart), parseFloat(style.borderRadius)];
      })
    );
  }

  const medium = [28, 12, 6];
  expect(await geometry(defaults)).toEqual([medium, medium, [24, 8, 5], medium, [36, 16, 8], [44, 24, 10]]);
  expect(await geometry(overrides)).toEqual(Array(6).fill([48, 18, 12]));

  const small = overrides.getByRole('button', { name: 'Small' });
  await small.hover();
  await expect(small).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await overrides.getByRole('heading').hover();
  await expect(overrides.getByRole('heading')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(small).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

test('one line matches a button, wrapping and thicker borders grow the row', async ({ page }) => {
  await page.goto('list-item.html');
  const row = page.getByRole('button', { name: 'New folder' });
  const initial = await row.evaluate((row) => {
    const control = document.createElement('button');
    control.className = 'hb-button';
    control.textContent = row.textContent;
    row.after(control);
    const height = control.offsetHeight;
    control.remove();
    return height;
  });
  expect((await row.boundingBox()).height).toBe(initial);
  await expect(row).toHaveCSS('padding-block-start', '4px');

  const measured = await row.evaluate((row) => {
    row.style.inlineSize = '12rem';
    row.textContent = 'Shared project files for collaborators';
    const wrapped = row.offsetHeight;
    const line = parseFloat(getComputedStyle(row).lineHeight);
    row.style.setProperty('--hb-list-item-font-size', '28px');
    const large = row.offsetHeight;
    row.style.setProperty('--hb-list-item-border-width', '10px');
    return {
      wrapped,
      line,
      padding: getComputedStyle(row).paddingBlockStart,
      large,
      thick: row.offsetHeight,
      fits: row.scrollWidth <= row.clientWidth && row.scrollHeight <= row.clientHeight,
    };
  });
  expect(measured.wrapped).toBe(initial + measured.line);
  expect(measured.large).toBeGreaterThan(measured.wrapped);
  expect(measured.thick).toBeGreaterThanOrEqual(measured.large + 18);
  expect(measured.fits).toBe(true);
  expect(measured.padding).toBe('0px');
});

test('a zero border preserves the padding of a two-line row', async ({ page }) => {
  await page.goto('list-item.html');
  const row = page.getByRole('button', { name: /Projects Shared/ });
  await expect(row).toHaveCSS('height', '46px');
  for (const width of ['0px', '0', 'var(--hb-gap-0)']) {
    await row.evaluate((el, value) => el.parentElement.style.setProperty('--hb-list-item-border-width', value), width);
    await expect(row).toHaveCSS('border-top-width', '0px');
    await expect(row).toHaveCSS('padding-block-start', '5px');
    await expect(row).toHaveCSS('height', '46px');
  }
});

test('a counter or shortcut uses the row padding and stays inside the border', async ({ page }) => {
  await page.goto('list-item.html');
  const row = page.getByRole('button', { name: /^Projects/ });
  await row.locator('.hb-list-item__description').evaluate((el) => el.remove());
  const slot = row.locator('.hb-list-item__trailing');
  await expect(slot).toHaveCSS('height', '20px');
  await expect(row).toHaveCSS('height', '28px');
  await slot.evaluate((el) => {
    const key = document.createElement('kbd');
    key.className = 'hb-list-item__trailing hb-hotkey';
    key.textContent = '→';
    el.replaceWith(key);
  });
  await expect(slot).toHaveCSS('padding-block-start', '1px');
  await expect(row).toHaveCSS('height', '28px');
  await row.evaluate((el) => el.style.setProperty('--hb-hotkey-line', '32px'));
  await expect(row).toHaveCSS('height', '36px');
  await row.evaluate((el) => el.style.setProperty('--hb-list-item-border-width', '8px'));
  await expect(row).toHaveCSS('height', '50px');
  const box = await row.boundingBox();
  const key = await slot.boundingBox();
  expect(key.y).toBe(box.y + 8);
  expect(key.y + key.height).toBe(box.y + box.height - 8);
});

for (const scheme of ['light', 'dark']) {
  test(`selection, highlight, disabled and focus remain independent in ${scheme}`, async ({ page, browserName }) => {
    await page.goto('list-item.html');
    if (scheme === 'dark') await page.getByRole('button', { name: 'Dark theme' }).click();
    const options = page.getByRole('listbox', { name: 'Folders' });
    const selected = options.getByRole('option', { name: 'Inbox' });
    const highlighted = options.getByRole('option', { name: 'Projects' });
    const disabled = options.getByRole('option', { name: 'Archive' });
    const check = highlighted.locator('.hb-list-item__check');
    const title = highlighted.locator('.hb-list-item__title');
    const background = (item) => item.evaluate((row) => getComputedStyle(row).backgroundColor);
    await options.evaluate((box) => box.style.setProperty('--hb-list-item-background', 'rgb(1, 2, 3)'));
    await expect(highlighted).toHaveCSS('background-color', 'rgb(1, 2, 3)');
    await expect(highlighted).toHaveCSS('outline-offset', '-2px');
    await expect(highlighted).toHaveCSS('outline-style', 'solid');
    await expect(selected).toHaveCSS('outline-style', 'none');
    await expect(check).toBeHidden();
    await expect(selected.locator('.hb-list-item__check')).toBeVisible();
    const before = await title.boundingBox();
    await highlighted.evaluate((row) => row.setAttribute('aria-selected', 'true'));
    await expect(check).toBeVisible();
    expect(await title.boundingBox()).toEqual(before);
    await expect(highlighted).toHaveCSS('outline-style', 'solid');
    const selectedFill = await background(selected);
    expect(selectedFill).not.toBe('rgb(1, 2, 3)');
    await highlighted.hover();
    expect(await background(highlighted)).toBe(selectedFill);
    await expect(disabled).toBeDisabled();
    const disabledFill = await background(disabled);
    expect(disabledFill).not.toBe(selectedFill);
    await disabled.hover();
    expect(await background(disabled)).toBe(disabledFill);
    // On macOS, WebKit's Option+Tab includes buttons in sequential navigation.
    const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
    await page.getByRole('button', { name: 'New folder' }).press(tab);
    const action = page.getByRole('button', { name: /Projects Shared/ });
    await expect(action).toBeFocused();
    await expect(action).toHaveCSS('outline-style', 'solid');
    await expect(action).toHaveCSS('outline-offset', '0px');
  });
}

test('disabled ARIA rows use the system disabled color in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  await page.goto('tabs.html');
  await page.locator('#workspace-sections').evaluate((el) => {
    el.style.inlineSize = '170px';
  });
  await expect(page.getByRole('tab', { name: 'Archive' })).toBeHidden();
  await page.getByRole('button', { name: 'More', exact: true }).press('ArrowUp');
  const archive = page.getByRole('menuitem', { name: 'Archive' });
  await expect(archive).toBeFocused();
  await expect(archive).toHaveCSS('outline-style', 'solid');
  const disabledColor = await page.evaluate(() => {
    const probe = document.createElement('span');
    probe.style.color = 'GrayText';
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  await expect(archive.locator('.hb-list-item__title')).toHaveCSS('color', disabledColor);
  await expect(page.getByRole('menuitem', { name: 'Settings' })).not.toHaveCSS('color', disabledColor);
});
