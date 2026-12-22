const review = document.getElementById('sheet-review');
const sheet = review.querySelector('.hb-sheet');
const heights = review.querySelector('[data-heights]');

function selectHeight(value) {
  sheet.dataset.snap = value;
  for (const button of heights.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', button.dataset.height === value);
  }
}

for (const opener of document.querySelectorAll('#sheet-edges [data-edge]')) {
  opener.addEventListener('click', () => {
    sheet.dataset.side = opener.dataset.edge;
    heights.hidden = opener.dataset.edge !== 'bottom';
    if (heights.hidden) delete sheet.dataset.snap;
    else selectHeight('small');
    sheet.dataset.state = 'open';
    review.showModal();
    review.querySelector('.hb-sheet__content').scrollTop = 0;
  });
}

for (const button of heights.querySelectorAll('button')) {
  button.addEventListener('click', () => selectHeight(button.dataset.height));
}

review.querySelector('[data-finish]').addEventListener('click', () => review.close());
review.addEventListener('close', () => {
  if (!review.open) sheet.dataset.state = 'closed';
});

const picker = document.getElementById('project-picker');
const choose = document.getElementById('project-picker-open');
const search = picker.querySelector('input');
const [closePicker, cancelPicker] = picker.querySelectorAll('[data-close]');
const projects = picker.querySelectorAll('[role="group"] button');
const projectStatus = picker.querySelector('[role="status"]');

function filterProjects() {
  const query = search.value.trim().toLowerCase();
  let matches = 0;
  for (const button of projects) {
    button.hidden = !button.textContent.toLowerCase().includes(query);
    if (!button.hidden) matches++;
  }
  const message = matches ? '' : 'No matching projects.';
  if (projectStatus.textContent !== message) projectStatus.textContent = message;
  picker.querySelector('.project-results').scrollTop = 0;
  picker.querySelector('.hb-sheet__content').scrollTop = 0;
}

choose.addEventListener('click', () => {
  choose.focus();
  search.value = '';
  picker.showModal();
  filterProjects();
});
search.addEventListener('input', filterProjects);
for (const button of projects) {
  button.addEventListener('click', () => {
    document.getElementById('current-project').textContent = `Current project: ${button.textContent}`;
    picker.close();
  });
}
picker.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab') return;
  if (event.target === picker || event.target === (event.shiftKey ? closePicker : cancelPicker)) {
    event.preventDefault();
    (event.shiftKey ? cancelPicker : closePicker).focus();
  }
});

// A drag across the panel edge dispatches click on the common ancestor.
const veil = picker.querySelector('.hb-sheet');
let veilClick = false;
picker.addEventListener('pointerdown', (event) => {
  veilClick = event.target === veil;
});
picker.addEventListener('pointerup', (event) => {
  veilClick &&= event.target === veil;
});
picker.addEventListener('click', (event) => {
  if (event.target.matches('[data-close]') || (veilClick && event.target === veil)) picker.close();
});
