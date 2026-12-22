import { csvState } from './csv.js';

const example = document.querySelector('.csv-import');
const toggle = example.querySelector('[type="checkbox"]');
const zone = example.querySelector('.hb-drop-zone');
const input = zone.querySelector('[type="file"]');
const hint = zone.querySelector('#csv-hint');
const instructions = hint.textContent;
const alert = example.querySelector('.hb-alert');
const error = example.querySelector('#csv-error');
const progress = example.querySelector('[role="progressbar"]');
const status = example.querySelector('[role="status"]');
let timer;

function showProgress(value) {
  progress.setAttribute('aria-valuenow', value);
  progress.style.setProperty('--hb-progress-value', `${value}%`);
}

function reset() {
  clearInterval(timer);
  progress.hidden = true;
  alert.hidden = true;
  input.removeAttribute('aria-invalid');
  error.textContent = '';
  status.textContent = '';
}

function importFiles(files) {
  if (input.disabled || !files.length) return;
  reset();
  if (csvState(files) !== 'valid') {
    input.setAttribute('aria-invalid', 'true');
    alert.hidden = false;
    error.textContent = files.length > 1 ? 'Choose only one CSV file.' : `${files[0].name} is not a CSV file.`;
    return;
  }

  const name = files[0].name;
  status.textContent = `Simulating import of ${name}…`;
  let value = 0;
  showProgress(value);
  progress.hidden = false;
  timer = setInterval(() => {
    value += 25;
    showProgress(value);
    if (value === 100) {
      clearInterval(timer);
      status.textContent = `Simulation complete for ${name}.`;
    }
  }, 400);
}

function setDrag(state) {
  if (state) zone.dataset.drag = state;
  else delete zone.dataset.drag;
  const messages = { valid: 'Drop to import.', invalid: 'Choose only one CSV file.' };
  hint.textContent = input.disabled ? 'Import disabled.' : (messages[state] ?? instructions);
}

function preview(event) {
  if (!event.dataTransfer.types.includes('Files')) return;
  event.preventDefault();
  if (input.disabled) {
    event.dataTransfer.dropEffect = 'none';
    return;
  }
  const files = [...event.dataTransfer.items].filter((item) => item.kind === 'file');
  const state = csvState(files);
  if (state !== zone.getAttribute('data-drag')) setDrag(state);
}

zone.addEventListener('dragenter', preview);
zone.addEventListener('dragover', preview);
zone.addEventListener('dragleave', (event) => {
  if (!zone.contains(event.relatedTarget)) setDrag(null);
});
zone.addEventListener('drop', (event) => {
  if (!event.dataTransfer.types.includes('Files')) return;
  event.preventDefault();
  setDrag(null);
  importFiles(event.dataTransfer.files);
});

input.addEventListener('change', () => {
  importFiles(input.files);
  input.value = '';
});

function syncDisabled() {
  input.disabled = toggle.checked;
  setDrag(null);
  if (input.disabled) reset();
}

toggle.addEventListener('change', syncDisabled);
window.addEventListener('pageshow', syncDisabled);
