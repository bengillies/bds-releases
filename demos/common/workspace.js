import { reports } from './fixtures.js';
import { reportFigures } from './report.js';
import {
  ledger,
  projects,
  activity,
  balance,
  capacity,
  rows,
  cards,
  inProgress,
  historyList,
  invoiceLinks,
  money,
  total,
  unpaidStatus,
  projectSummary,
  ledgerSummary,
} from './studio.js';

const $ = (id) => document.getElementById(id);
function enableActions() {
  document
    .querySelectorAll('[data-studio-action][hidden]')
    .forEach((node) => (node.hidden = false));
}

const period = document.querySelector('#period');
period.disabled = false;
period.addEventListener('change', () => {
  const figures = document.querySelector('#figures');
  const open = figures.querySelector('details').open;
  figures.innerHTML = reportFigures(reports[period.value]);
  $('capacity').innerHTML = capacity(reports[period.value]);
  figures.querySelector('details').open = open;
});

const prompts = document.querySelector('#prompts');
prompts.hidden = false;
prompts.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const draft = document.querySelector('#draft');
  draft.value += (draft.value ? '\n' : '') + button.textContent.trim();
  draft.focus();
});

const search = $('invoice-search');
const status = $('invoice-status');
const sort = $('invoice-sort');
function renderRegister() {
  const term = search.value.trim().toLowerCase().replaceAll('–', '-');
  const items = ledger.filter(
    (i) =>
      (status.value === 'all' || i.status === status.value) &&
      [i.client, i.project, i.id].some((value) =>
        value.toLowerCase().replaceAll('–', '-').includes(term),
      ),
  );
  if (sort.value === 'due') items.sort((a, b) => a.due.localeCompare(b.due));
  if (sort.value === 'amount') items.sort((a, b) => b.amount - a.amount);
  $('invoice-count').textContent =
    `${items.length} of ${ledger.length} invoices · ${total(items)} shown`;
  $('invoice-rows').innerHTML = rows(items);
  $('invoice-empty').hidden = items.length !== 0;
  $('invoice-rows').hidden = !items.length;
  enableActions();
}
function clearFilters() {
  search.value = '';
  status.value = 'all';
  renderRegister();
}
search.addEventListener('input', renderRegister);
status.addEventListener('change', renderRegister);
sort.addEventListener('change', renderRegister);
$('invoice-clear').addEventListener('click', () => {
  clearFilters();
  search.focus();
});

function record(target, text) {
  activity.unshift({
    target,
    text,
    time:
      'This session · ' +
      new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
  });
  $('recent-list').innerHTML = historyList(activity.slice(0, 3));
  $('active-list').innerHTML = inProgress();
  $('project-summary').textContent = projectSummary();
  $('project-cards').innerHTML = cards();
  $('balance').innerHTML = balance();
  $('ledger-summary').textContent = ledgerSummary();
  $('invoice-links').innerHTML = invoiceLinks();
  renderRegister();
  markCurrent();
  $('notice').hidden = false;
  $('notice').textContent = text;
}

const invoiceDialog = $('invoice-dialog');
const project = $('project');
const client = $('client');
let editing;
function chooseProject() {
  const item = projects[project.value];
  client.readOnly = Boolean(item);
  client.value = item?.client ?? (editing?.projectKey == null ? (editing?.client ?? '') : '');
}
project.addEventListener('change', chooseProject);

function openInvoice(invoice, projectKey) {
  editing = invoice;
  $('invoice-form').reset();
  $('invoice-title').textContent = invoice ? 'Edit ' + invoice.id : 'New invoice';
  $('invoice-form').querySelector('[type=submit]').textContent = invoice
    ? 'Save invoice'
    : 'Create invoice';
  project.value = invoice?.projectKey ?? projectKey ?? '';
  chooseProject();
  if (invoice) {
    $('amount').value = invoice.amount;
    $('due').value = invoice.due;
  }
  invoiceDialog.showModal();
  (client.readOnly ? $('amount') : client).focus();
}

$('invoice-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const linked = projects[project.value];
  const due = $('due').value;
  const invoice = editing ?? {
    key: ledger.length,
    id: 'INV–' + String(Number(ledger[0].id.split('–')[1]) + 1).padStart(3, '0'),
  };
  Object.assign(invoice, {
    client: client.value.trim(),
    projectKey: linked?.key,
    project: linked?.name ?? 'New commission',
    due,
    amount: $('amount').valueAsNumber,
    status: invoice.status === 'paid' ? 'paid' : unpaidStatus(due),
  });
  if (!editing) ledger.unshift(invoice);
  invoiceDialog.close();
  search.value = '';
  status.value = 'all';
  record(
    'invoice-' + invoice.key,
    `${editing ? 'Updated' : 'Created'} ${invoice.id} for ${invoice.client} · ${money(invoice.amount)}.`,
  );
  if (editing) document.querySelector(`[data-edit="${invoice.key}"]`).focus();
  else if (linked && !$('projects').hidden)
    document.querySelector(`[data-new="${linked.key}"]`).focus();
});

let currentProject;
$('progress-form').addEventListener('submit', (event) => {
  event.preventDefault();
  currentProject.progress = $('completion').valueAsNumber;
  $('progress-dialog').close();
  record(
    'project-' + currentProject.key,
    `${currentProject.client} · ${currentProject.name} is ${currentProject.progress}% complete.`,
  );
  document.querySelector(`[data-progress="${currentProject.key}"]`).focus();
});

$('report').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if ('new' in data) openInvoice(null, data.new);
  if ('edit' in data) openInvoice(ledger.find((i) => i.key === Number(data.edit)));
  if ('progress' in data) {
    currentProject = projects[data.progress];
    $('progress-name').textContent = currentProject.client + ' · ' + currentProject.name;
    $('completion').value = currentProject.progress;
    $('progress-dialog').showModal();
    $('completion').focus();
  }
  if ('payment' in data) {
    const item = ledger.find((i) => i.key === Number(data.payment));
    const reopen = item.status === 'paid';
    item.status = reopen ? unpaidStatus(item.due) : 'paid';
    record(
      'invoice-' + item.key,
      `${reopen ? 'Reopened' : 'Marked paid'}: ${item.id} · ${item.client} · ${money(item.amount)}.`,
    );
    (document.querySelector(`[data-payment="${item.key}"]`) ?? status).focus();
  }
});

// The application, not the pane controller, owns routes and contextual links.
function markCurrent() {
  const area = document.querySelector('[data-view]:not([hidden])');
  const target = $(location.hash.slice(1));
  const match = area.contains(target) ? target : area;
  for (const link of document.querySelectorAll('[data-area] a')) {
    if (link.hash === '#' + match.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
function selectArea() {
  $('notice').hidden = true;
  const id = location.hash.slice(1);
  if (/^invoice-\d+$/.test(id) && !$(id)) clearFilters();
  const target = $(id);
  const area =
    id === 'report'
      ? document.querySelector('[data-view]:not([hidden])')
      : target?.closest('[data-view]') || $('overview');
  for (const view of document.querySelectorAll('[data-view]')) view.hidden = view !== area;
  if (area.id === 'activity') {
    $('payments').hidden = id !== 'payments';
    $('milestones').hidden = id !== 'milestones';
    const prefix = id === 'payments' ? 'invoice-' : id === 'milestones' ? 'project-' : '';
    $('updates').innerHTML = historyList(
      activity.filter((entry) => entry.target.startsWith(prefix)),
    );
  }
  markCurrent();
  if (target?.matches('details')) target.open = true;
  if (area === target || !target || area.id === 'activity') $('report').scrollTop = 0;
  else if (area.contains(target)) target.scrollIntoView({ block: 'start' });
}
renderRegister();
selectArea();
window.addEventListener('hashchange', selectArea);
// Re-selecting an already active fragment does not fire hashchange.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash && !event.defaultPrevented) selectArea();
});
