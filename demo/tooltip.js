const tools = document.querySelector('.format-tools');
let timer;
let openHint;
let closedAt = -Infinity;

function dismissHint() {
  clearTimeout(timer);
  if (!openHint) return;
  openHint.hidden = true;
  openHint = null;
  closedAt = performance.now();
}

function showHint(hint) {
  dismissHint();
  openHint = hint;
  hint.hidden = false;
}

for (const button of tools.querySelectorAll('button')) {
  const hint = document.getElementById(button.getAttribute('aria-describedby'));
  const anchor = button.parentElement;

  anchor.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    if (openHint || performance.now() - closedAt < 300) showHint(hint);
    else timer = setTimeout(() => showHint(hint), 500);
  });
  anchor.addEventListener('pointerleave', () => {
    clearTimeout(timer);
    if (hint === openHint && !button.matches(':focus-visible')) dismissHint();
  });
  button.addEventListener('focus', () => {
    if (button.matches(':focus-visible')) showHint(hint);
  });
  button.addEventListener('blur', () => {
    if (hint === openHint) dismissHint();
  });
  button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true');
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') dismissHint();
});
document.addEventListener('pointerdown', (event) => {
  if (!tools.contains(event.target)) dismissHint();
});
