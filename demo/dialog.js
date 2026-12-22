const exportSettings = document.getElementById('export-settings');
const settingsForm = exportSettings.querySelector('form');

document.getElementById('export-settings-open').addEventListener('click', () => {
  settingsForm.reset();
  exportSettings.returnValue = '';
  exportSettings.showModal();
});
for (const button of settingsForm.querySelectorAll('[data-dismiss]')) {
  button.addEventListener('click', () => exportSettings.close());
}
settingsForm.addEventListener('submit', () => {
  for (const field of settingsForm.querySelectorAll('input')) field.defaultValue = field.value;
});

const organize = document.getElementById('organize');
const opener = document.getElementById('organize-open');
const move = document.getElementById('move-project');
const team = document.getElementById('team-folders');
const menu = document.getElementById('move-menu');
const submenu = document.getElementById('team-menu');
const [closeButton, done] = organize.querySelectorAll('[data-dismiss]');

function setMenuOpen(trigger, open, last = false) {
  const panel = trigger === move ? menu : submenu;
  if (trigger === move) {
    submenu.hidden = true;
    team.setAttribute('aria-expanded', 'false');
  }
  trigger.setAttribute('aria-expanded', open);
  panel.hidden = !open;
  if (open) (last ? panel.lastElementChild : panel.firstElementChild).focus();
  else trigger.focus();
}

opener.addEventListener('click', () => {
  opener.focus();
  if (!menu.hidden) setMenuOpen(move, false);
  organize.showModal();
});

organize.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button === move) return setMenuOpen(move, menu.hidden);
  if (button === team) return setMenuOpen(team, submenu.hidden);
  if (button && menu.contains(button)) {
    organize.querySelector('[role="status"]').textContent = `Folder: ${button.textContent}`;
  }
  if (!menu.hidden && (button || !menu.contains(event.target))) setMenuOpen(move, false);
  if (button === closeButton || button === done) organize.close();
});

function dismissMenu(event) {
  if (menu.hidden) return;
  event.preventDefault();
  setMenuOpen(submenu.hidden ? move : team, false);
}

organize.addEventListener('cancel', dismissMenu);
organize.addEventListener('keydown', (event) => {
  const { key, target, shiftKey } = event;
  // A second native cancel without fresh user activation may be non-cancelable.
  if (key === 'Escape') return dismissMenu(event);
  if (key === 'Tab') {
    if (!menu.hidden) setMenuOpen(move, false);
    else if (target === organize || target === (shiftKey ? closeButton : done)) {
      event.preventDefault();
      (shiftKey ? done : closeButton).focus();
    }
    return;
  }
  if (target === move && (key === 'ArrowUp' || key === 'ArrowDown')) {
    event.preventDefault();
    setMenuOpen(move, true, key === 'ArrowUp');
    return;
  }
  if (menu.hidden) return;

  const rtl = getComputedStyle(organize).direction === 'rtl';
  const panel = submenu.hidden ? menu : submenu;
  const items = [...panel.querySelectorAll(':scope > [role="menuitem"]')];
  const index = items.indexOf(target);
  if (key === (rtl ? 'ArrowLeft' : 'ArrowRight') && target === team) setMenuOpen(team, true);
  else if (key === (rtl ? 'ArrowRight' : 'ArrowLeft') && !submenu.hidden) setMenuOpen(team, false);
  else if (key === 'ArrowDown') items[(index + 1) % items.length].focus();
  else if (key === 'ArrowUp') items.at(index - 1).focus();
  else if (key === 'Home') items[0].focus();
  else if (key === 'End') items.at(-1).focus();
  else return;
  event.preventDefault();
});
