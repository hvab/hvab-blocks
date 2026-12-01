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
