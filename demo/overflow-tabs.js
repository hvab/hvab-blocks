document.addEventListener('DOMContentLoaded', () => {
  const workspace = document.querySelector('.workspace-sections');
  const row = workspace.querySelector('.workspace-tab-row');
  const list = row.querySelector('[role="tablist"]');
  const tabs = [...list.children];
  const more = row.querySelector('.workspace-more');
  const menu = workspace.querySelector('[role="menu"]');
  let selected = list.querySelector('[aria-selected="true"]');

  const items = tabs.map((tab) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'hb-list-item';
    item.setAttribute('role', 'menuitem');
    item.tabIndex = -1;
    const title = document.createElement('span');
    title.className = 'hb-list-item__title';
    title.textContent = tab.querySelector('.workspace-tab-label').textContent;
    item.append(title);
    const count = tab.querySelector('.hb-tabs__counter');
    if (count) {
      const counter = document.createElement('span');
      counter.className = 'hb-list-item__trailing hb-label hb-label_size_xs';
      counter.textContent = count.textContent;
      item.append(' ', counter);
    }
    if (tab.disabled) item.setAttribute('aria-disabled', 'true');
    item.addEventListener('click', () => {
      if (!tab.disabled) select(tab);
    });
    menu.append(item);
    return item;
  });

  function closeMenu() {
    menu.hidden = true;
    more.setAttribute('aria-expanded', 'false');
  }

  function layout() {
    const focus = document.activeElement;
    row.dataset.measuring = '';
    more.hidden = false;
    tabs.forEach((tab) => (tab.hidden = false));
    const widths = tabs.map((tab) => tab.getBoundingClientRect().width);
    const gap = parseFloat(getComputedStyle(list).columnGap);
    const total = widths.reduce((sum, width) => sum + width, 0) + (tabs.length - 1) * gap;
    const available = row.getBoundingClientRect().width;
    more.hidden = total <= available;
    if (!more.hidden) {
      let remaining = list.getBoundingClientRect().width - widths[tabs.indexOf(selected)];
      tabs.forEach((tab, index) => {
        if (tab === selected) return;
        tab.hidden = widths[index] + gap > remaining;
        if (!tab.hidden) remaining -= widths[index] + gap;
      });
    }
    delete row.dataset.measuring;
    items.forEach((item, index) => (item.hidden = !tabs[index].hidden));
    if (more.hidden || (!menu.hidden && items.includes(focus) && focus.hidden)) closeMenu();
    if (focus.hidden && (focus === more || tabs.includes(focus) || items.includes(focus))) {
      (more.hidden ? selected : more).focus();
    }
  }

  function select(tab) {
    selected = tab;
    closeMenu();
    for (const candidate of tabs) {
      const active = candidate === tab;
      candidate.setAttribute('aria-selected', String(active));
      candidate.tabIndex = active ? 0 : -1;
      document.getElementById(candidate.getAttribute('aria-controls')).hidden = !active;
    }
    layout();
    tab.focus();
  }

  function navigate(event, entries, previousKey, nextKey, activate) {
    const index = entries.indexOf(event.target);
    let next;
    switch (event.key) {
      case 'Home':
        next = entries[0];
        break;
      case 'End':
        next = entries.at(-1);
        break;
      case previousKey:
        next = entries[(index + entries.length - 1) % entries.length];
        break;
      case nextKey:
        next = entries[(index + 1) % entries.length];
        break;
      default:
        return;
    }
    event.preventDefault();
    activate(next);
  }

  function openMenu(last = false) {
    menu.hidden = false;
    more.setAttribute('aria-expanded', 'true');
    items
      .filter((item) => !item.hidden)
      .at(last ? -1 : 0)
      .focus();
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => select(tab)));
  list.addEventListener('keydown', (event) => {
    const rtl = getComputedStyle(list).direction === 'rtl';
    navigate(
      event,
      tabs.filter((tab) => !tab.hidden && !tab.disabled),
      rtl ? 'ArrowRight' : 'ArrowLeft',
      rtl ? 'ArrowLeft' : 'ArrowRight',
      select
    );
  });
  // Keep focus inside the example until click toggles the menu, including in WebKit.
  more.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    more.focus();
  });
  more.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  more.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      openMenu(event.key === 'ArrowUp');
    }
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' || event.key === 'Tab') {
      closeMenu();
      more.focus();
    } else {
      navigate(
        event,
        items.filter((item) => !item.hidden),
        'ArrowUp',
        'ArrowDown',
        (item) => item.focus()
      );
    }
  });
  workspace.addEventListener('focusout', (event) => {
    if (event.relatedTarget !== more && !menu.contains(event.relatedTarget)) closeMenu();
  });
  document.addEventListener('pointerdown', (event) => {
    if (event.target !== more && !menu.contains(event.target)) closeMenu();
  });
  document.querySelector('.workspace-width input').addEventListener('input', (event) => {
    workspace.style.inlineSize = event.target.valueAsNumber + 'rem';
  });
  new ResizeObserver(layout).observe(row);
  document.fonts.ready.then(layout);
  layout();
});
