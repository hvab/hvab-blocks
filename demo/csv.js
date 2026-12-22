// Drag items expose types before the browser exposes filenames.
export function csvState(files) {
  if (!files.length) return null;
  if (files.length > 1) return 'invalid';

  const file = files[0];
  if (file.type === 'text/csv') return 'valid';
  if (file.name === undefined) return null;
  return file.name.toLowerCase().endsWith('.csv') ? 'valid' : 'invalid';
}
