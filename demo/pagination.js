const archive = document.querySelector('[data-page-browser]');
const collection = archive.querySelector('select');
const form = archive.querySelector('form');
const input = form.elements.page;
const previous = archive.querySelector('[data-previous]');
const next = archive.querySelector('[data-next]');
const error = archive.querySelector('[role="alert"]');
let currentPage = 1;

function showPage(page) {
  const focused = document.activeElement;
  currentPage = page;
  previous.disabled = page === 1;
  next.disabled = page === Number(collection.value);
  if (focused === previous && previous.disabled) next.focus();
  if (focused === next && next.disabled) previous.focus();
  input.value = String(page);
  input.removeAttribute('aria-invalid');
  error.textContent = '';
  archive.querySelector('[data-page-summary]').textContent = `Page ${page} of ${collection.value}`;
  archive.querySelector('[data-page-content]').textContent = `${collection.selectedOptions[0].text} · Record ${page}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  const page = Number(value);
  if (!/^\d+$/.test(value) || page < 1 || page > Number(collection.value)) {
    input.setAttribute('aria-invalid', 'true');
    error.textContent = `Enter a whole page number from 1 to ${collection.value}.`;
    input.focus();
    return;
  }
  showPage(page);
});

previous.addEventListener('click', () => showPage(currentPage - 1));
next.addEventListener('click', () => showPage(currentPage + 1));
collection.addEventListener('change', () => showPage(1));
