const notifications = document.getElementById('notification-positions');
const region = notifications.querySelector('.hb-toaster');
const add = notifications.querySelector('[data-add]');
let sequence = 0;

notifications.querySelector('[name="corner"]').addEventListener('change', ({ target }) => {
  region.dataset.placement = target.value;
});
notifications.querySelector('[name="mobile"]').addEventListener('change', ({ target }) => {
  region.classList.toggle('hb-toaster_mobile-wide', target.checked);
});

function addNotification() {
  if (region.childElementCount === 3) region.firstElementChild.remove();
  sequence += 1;
  const card = notifications.querySelector('template').content.firstElementChild.cloneNode(true);
  card.querySelector('.hb-toast__title').textContent = `Export ${sequence}`;
  const close = card.querySelector('button');
  close.setAttribute('aria-label', `Dismiss export ${sequence} notification`);
  close.addEventListener('click', () => {
    const next = card.nextElementSibling || card.previousElementSibling;
    card.remove();
    (next?.querySelector('button') || add).focus();
  });
  region.append(card);
  region.scrollTop = region.scrollHeight;
}

add.addEventListener('click', addNotification);
addNotification();
