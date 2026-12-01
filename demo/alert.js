document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.alert-width input').addEventListener('input', (event) => {
    document.getElementById('workspace-alert').style.inlineSize = event.target.valueAsNumber + 'rem';
  });
  for (const example of document.querySelectorAll('.alert-example')) {
    const alert = example.querySelector('.hb-alert');
    const restore = example.querySelector('.alert-restore');
    const result = example.querySelector('output');
    for (const action of alert.querySelectorAll('[data-storage]')) {
      action.addEventListener('click', () => {
        result.textContent =
          action.dataset.storage === 'usage'
            ? 'Documents use 72 GB. Attachments use 20 GB. 8 GB remain.'
            : 'Archive unused attachments and empty the workspace trash.';
      });
    }
    alert.querySelector('.hb-alert__close').addEventListener('click', () => {
      alert.hidden = true;
      result.textContent = '';
      restore.hidden = false;
      restore.focus();
    });
    restore.addEventListener('click', () => {
      alert.hidden = false;
      restore.hidden = true;
      alert.querySelector('[data-storage]').focus();
    });
  }
});
