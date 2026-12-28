import { checkMarkup } from './markup/index.js';

const field = (id) => document.getElementById(id);
const area = field('source'),
  picker = field('source-file'),
  output = field('result');
const panel = field('local-check');
const limit = 1024 * 1024;
function message(text) {
  output.textContent = text;
  field('findings').replaceChildren();
}
try {
  const response = await fetch(new URL('../contracts.json', import.meta.url));
  if (!response.ok) throw Error();
  const contract = await response.json();
  if (contract.bdsVersion !== panel.dataset.version) throw Error();
  picker.addEventListener('change', async () => {
    const file = picker.files[0];
    if (!file) return;
    area.value = '';
    if (file.size > limit) return message('Use the CLI for files over 1 MiB.');
    try {
      area.value = await file.text();
      message('File loaded locally. Choose Check markup to inspect it.');
    } catch {
      message('The selected file could not be read.');
    }
  });
  area.addEventListener('input', () => {
    picker.value = '';
    message('Ready to check.');
  });
  field('scope').addEventListener('change', () => message('Ready to check.'));
  field('clear-source').addEventListener('click', () => {
    area.value = '';
    picker.value = '';
    message('Cleared.');
    area.focus();
  });
  field('validate').addEventListener('click', async () => {
    const html = area.value;
    if (!html.trim()) return message('Paste HTML or choose a file first.');
    if (new Blob([html]).size > limit) return message('Use the CLI for files over 1 MiB.');
    try {
      const entries = await checkMarkup({
        html,
        file: 'input',
        checks: ['html', 'components', 'composition'],
        scope: field('scope').value,
        contract,
        enhancement: 'auto',
      });
      message(
        entries.length
          ? entries.length + ' finding' + (entries.length === 1 ? '' : 's') + '.'
          : 'Markup checks passed.',
      );
      for (const item of entries.slice(0, 100)) {
        const row = document.createElement('li');
        row.textContent =
          'Line ' +
          item.line +
          ', column ' +
          item.column +
          ' · ' +
          item.rule +
          ' — ' +
          item.message +
          ' ' +
          item.fix;
        field('findings').append(row);
      }
      if (entries.length > 100) output.textContent += ' Showing the first 100.';
    } catch {
      message('Could not inspect this input. Check its HTML syntax or use the CLI.');
    }
  });
  panel.hidden = false;
  field('loading').hidden = true;
} catch {
  field('loading').textContent =
    'The matching contract could not be loaded. Reload this page or use the CLI.';
}
