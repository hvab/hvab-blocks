document.addEventListener('DOMContentLoaded', () => {
  const example = document.querySelector('.file-menu');
  const trigger = example.querySelector('#file-actions');
  const move = example.querySelector('#file-move');
  const main = example.querySelector('#file-panel');
  const folders = example.querySelector('#folder-panel');
  const folder = example.querySelector('[data-file-location]');
  const result = example.querySelector('[data-file-result]');
  const details = example.querySelector('.hb-definition-list');
  const detailFolder = details.querySelector('[data-file-folder]');
  let copies = 0;

  function title(item) {
    return item.querySelector('.hb-list-item__title').textContent.trim();
  }

  function highlight(panel, item, scroll = false) {
    panel.querySelector('[data-highlighted]')?.removeAttribute('data-highlighted');
    const field = panel.querySelector('input');
    if (item) {
      item.setAttribute('data-highlighted', '');
      field.setAttribute('aria-activedescendant', item.id);
    } else {
      field.removeAttribute('aria-activedescendant');
    }
    if (scroll) (item ?? field).scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function filter(panel) {
    const field = panel.querySelector('input');
    const query = field.value.trim().toLowerCase();
    const items = [...panel.querySelectorAll('[role="menuitem"]')];
    for (const item of items) item.hidden = !title(item).toLowerCase().includes(query);
    const matches = items.filter((item) => !item.hidden);
    if (panel.querySelector('[data-highlighted]')?.hidden) highlight(panel, matches[0]);
    panel.querySelector('[data-clear]').hidden = !field.value;
    panel.querySelector('[data-empty]').textContent = matches.length ? '' : 'No matches.';
  }

  function setOpen(panel, open) {
    panel.hidden = !open;
    (panel === main ? trigger : move).setAttribute('aria-expanded', String(open));
    if (!open) {
      panel.querySelector('input').value = '';
      highlight(panel, null);
      filter(panel);
    }
  }

  function closeMenu(returnFocus) {
    setOpen(folders, false);
    setOpen(main, false);
    if (returnFocus) trigger.focus();
  }

  function returnFromFolders() {
    setOpen(folders, false);
    main.querySelector('input').focus({ preventScroll: true });
    highlight(main, move, true);
  }

  function toggleMenu(keyboard) {
    if (!main.hidden) return closeMenu(true);
    setOpen(main, true);
    if (keyboard) main.querySelector('input').focus();
  }

  function run(item) {
    if (item === move) {
      setOpen(folders, true);
      folders.querySelector('input').focus();
      return;
    }
    if (folders.contains(item)) {
      folder.textContent = title(item);
      detailFolder.textContent = folder.textContent;
      result.textContent = `Moved Quarterly report.pdf to ${folder.textContent}.`;
    } else if (item.id === 'file-duplicate') {
      copies += 1;
      result.textContent = `Created Quarterly report (copy ${copies}).pdf in ${folder.textContent}.`;
    } else {
      detailFolder.textContent = folder.textContent;
      details.hidden = false;
      result.textContent = 'Showing details for Quarterly report.pdf.';
    }
    closeMenu(true);
  }

  // Keep focus inside the example until click toggles the menu, including in WebKit.
  trigger.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    trigger.focus();
  });
  trigger.addEventListener('click', (event) => toggleMenu(event.detail === 0));
  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(main, true);
      main.querySelector('input').focus();
    }
  });

  for (const panel of [main, folders]) {
    const field = panel.querySelector('input');
    panel.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') field.focus({ preventScroll: true });
    });
    // Labels and panel padding must not move focus outside before the click.
    panel.addEventListener('mousedown', (event) => {
      if (event.button === 0 && event.target !== field) event.preventDefault();
    });
    field.addEventListener('input', () => {
      if (panel === main) setOpen(folders, false);
      filter(panel);
    });
    field.addEventListener('pointerdown', () => highlight(panel, null));
    panel.querySelector('[data-clear]').addEventListener('click', () => {
      field.value = '';
      highlight(panel, null);
      field.dispatchEvent(new Event('input'));
      field.focus();
    });
    for (const item of panel.querySelectorAll('[role="menuitem"]')) {
      item.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse') return;
        highlight(panel, item);
        if (panel === main) setOpen(folders, item === move);
      });
      item.addEventListener('click', () => run(item));
    }
    field.addEventListener('keydown', (event) => {
      if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const choices = [...panel.querySelectorAll('[role="menuitem"]:not([hidden])')];
      const active = panel.querySelector('[data-highlighted]');
      const index = choices.indexOf(active);
      const rtl = getComputedStyle(panel).direction === 'rtl';
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const next = event.key === 'ArrowDown' ? index + 1 : index === -1 ? choices.length - 1 : index - 1;
        highlight(panel, choices[next], true);
        if (panel === main) setOpen(folders, false);
      } else if ((event.key === 'Home' || event.key === 'End') && !field.value && active) {
        highlight(panel, event.key === 'Home' ? choices[0] : choices.at(-1), true);
        if (panel === main) setOpen(folders, false);
      } else if (event.key === 'Enter' && active) {
        run(active);
      } else if (event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') && active === move) {
        run(move);
      } else if (event.key === (rtl ? 'ArrowRight' : 'ArrowLeft') && panel === folders && !field.value) {
        returnFromFolders();
      } else {
        return;
      }
      event.preventDefault();
    });
  }

  example.addEventListener('keydown', (event) => {
    if (main.hidden || event.isComposing) return;
    if (event.key === 'Tab') {
      // Start native sequential navigation at the trigger, in either direction.
      closeMenu(true);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      if (!folders.hidden) {
        returnFromFolders();
      } else {
        closeMenu(true);
      }
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (
      !main.hidden &&
      !trigger.contains(event.target) &&
      !main.contains(event.target) &&
      !folders.contains(event.target)
    ) {
      closeMenu(false);
    }
  });
  example.addEventListener('focusout', (event) => {
    if (!main.hidden && event.relatedTarget && !example.contains(event.relatedTarget)) closeMenu(false);
  });
});
