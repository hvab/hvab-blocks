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
