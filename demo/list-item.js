import { createLookup, peoplePage } from './people.js';

const field = document.getElementById('person');
const list = document.getElementById('people');
const popup = list.parentElement;
const status = document.getElementById('people-status');
const spinner = document.querySelector('.people-picker .hb-spin');
const template = document.getElementById('person-option');

function announce(message) {
  if (status.textContent !== message) status.textContent = message;
}

function loadPage(query, offset) {
  spinner.hidden = false;
  if (!offset) {
    field.setAttribute('aria-busy', 'true');
    announce('Loading people…');
  }
  return new Promise((resolve) => setTimeout(() => resolve(peoplePage(query, offset)), 400));
}

function append(items, { query, offset, hasMore }) {
  for (const [name, email] of items) {
    const row = template.content.firstElementChild.cloneNode(true);
    row.id = `person-${list.childElementCount}`;
    row.querySelector('.hb-list-item__title').textContent = name;
    row.querySelector('.hb-list-item__description').textContent = email;
    list.append(row);
  }
  spinner.hidden = true;
  field.removeAttribute('aria-busy');
  popup.hidden = !offset;
  field.setAttribute('aria-expanded', String(!popup.hidden));
  announce(
    offset
      ? `${offset} ${offset === 1 ? 'person' : 'people'} found.${hasMore ? ' Scroll for more.' : ''}`
      : `No matches for “${query}”.`
  );
}

const lookup = createLookup(loadPage, append);

function reset() {
  lookup.close();
  field.removeAttribute('aria-activedescendant');
  field.removeAttribute('aria-busy');
  field.setAttribute('aria-expanded', 'false');
  list.scrollTop = 0;
  popup.hidden = true;
  spinner.hidden = true;
  list.replaceChildren();
}

function dismiss() {
  reset();
  announce('');
}

function search() {
  reset();
  const query = field.value.trim();
  if (query) lookup.search(query);
  else announce('');
}

function choose(row) {
  field.value = row.querySelector('.hb-list-item__title').textContent;
  dismiss();
}

field.addEventListener('input', search);
field.addEventListener('blur', dismiss);
field.addEventListener('keydown', (event) => {
  if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const active = list.querySelector('[aria-selected="true"]');
  if (event.key === 'Escape') {
    dismiss();
  } else if (event.key === 'Enter' && active) {
    choose(active);
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    if (popup.hidden) {
      if (spinner.hidden && field.value.trim()) search();
    } else {
      const down = event.key === 'ArrowDown';
      if (down && active === list.lastElementChild && !spinner.hidden) return event.preventDefault();
      const row = down
        ? (active?.nextElementSibling ?? list.firstElementChild)
        : (active?.previousElementSibling ?? list.lastElementChild);
      active?.setAttribute('aria-selected', 'false');
      active?.removeAttribute('data-highlighted');
      row.setAttribute('aria-selected', 'true');
      row.setAttribute('data-highlighted', '');
      field.setAttribute('aria-activedescendant', row.id);
      row.scrollIntoView({ block: 'nearest' });
      if (row === list.lastElementChild) lookup.more();
    }
  } else {
    return;
  }
  event.preventDefault();
});

function loadIfAtEnd() {
  if (list.clientHeight && list.scrollHeight - list.scrollTop - list.clientHeight <= 1) lookup.more();
}

list.addEventListener('scroll', loadIfAtEnd);
new ResizeObserver(loadIfAtEnd).observe(list);
list.addEventListener('mousedown', (event) => event.preventDefault());
list.addEventListener('click', (event) => {
  const row = event.target.closest('[role="option"]');
  if (row) choose(row);
});
