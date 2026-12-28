import { invoices as fixtures } from './fixtures.js';

// Keep the sample ledger on a fixed date, independently of the visitor's clock.
export const today = '2026-10-22';
export const ledger = fixtures.map((invoice, key) => ({ ...invoice, key, projectKey: key }));
export const projects = [
  ['Design', 68, '2026-11-06'],
  ['Development', 42, '2026-11-20'],
  ['Research', 85, '2026-10-30'],
  ['Editorial', 100, '2026-10-12'],
  ['Design', 100, '2026-10-08'],
].map(([phase, progress, delivery], key) => ({
  key,
  phase,
  progress,
  delivery,
  client: fixtures[key].client,
  name: fixtures[key].project,
}));

export const activity = [
  {
    target: 'project-0',
    text: 'Maya shared the first Field Guide concepts.',
    time: 'Today, 10:42',
  },
  { target: 'invoice-3', text: 'Common Ground paid £3,800.', time: 'Yesterday, 14:06' },
  { target: 'project-2', text: 'Open Water research synthesis completed.', time: '18 October' },
];

const escape = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const day = (date) =>
  new Date(date + 'T12:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
export const money = (amount) =>
  '£' +
  amount.toLocaleString('en-GB', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
export const total = (items) =>
  money(items.reduce((pence, item) => pence + Math.round(item.amount * 100), 0) / 100);
export const unpaidStatus = (due) => (due < today ? 'overdue' : 'sent');
export const invoiceLinks = () =>
  ledger.map(({ key, id }) => `<li><a href="#invoice-${key}">${id}</a></li>`).join('');
export const projectLinks = () =>
  projects
    .map(({ key, client }) => `<li><a href="#project-${key}">${escape(client)}</a></li>`)
    .join('');

export function ledgerSummary() {
  const open = ledger.filter((i) => i.status !== 'paid');
  return `${total(open)} outstanding · ${total(ledger.filter((i) => i.status === 'paid'))} paid · All periods`;
}

export function projectSummary() {
  const active = projects.filter((p) => p.progress < 100).length;
  return `${active} in progress · ${projects.length - active} delivered`;
}

export function balance() {
  const open = ledger.filter((i) => i.status !== 'paid');
  const late = open.filter((i) => i.status === 'overdue');
  return `<h3 class="bds-label">Outstanding · All periods</h3>
    <p class="bds-metric-value">${total(open)}</p>
    <p class="bds-utility">${open.length} open · ${total(late)} overdue</p>
    <a class="bds-link bds-utility" href="#invoices">View invoice register</a>`;
}

export function capacity({ utilisation }) {
  return `<h3 class="bds-label">Weekly capacity</h3>
    <p class="bds-metric-value">${Math.round(160 * (1 - utilisation / 100))}h free</p>
    <meter aria-label="Booked capacity" min="0" max="100" value="${utilisation}">${utilisation}%</meter>
    <p class="bds-utility">${utilisation}% booked · 160h studio week</p>`;
}

export function rows(items) {
  return items
    .map(({ key, id, client, project, due, amount, status }) => {
      const paid = status === 'paid';
      const action = paid ? 'Reopen' : 'Mark paid';
      return `<div class="bds-summary-row" id="invoice-${key}">
      <dt class="bds-stack" data-space="xs">${escape(client)}<span class="bds-meta bds-muted">${id}</span></dt>
      <dd class="bds-stack" data-space="xs">
        <span>${escape(project)}</span>
        <div class="bds-cluster">
          <strong>${money(amount)}</strong>
          <span class="bds-tag" data-tone="${paid ? 'success' : status === 'overdue' ? 'danger' : 'info'}">${status}</span>
          <span class="bds-meta">Due <time datetime="${due}">${day(due)}</time></span>
        </div>
      </dd>
      <dd data-studio-action hidden><div class="bds-cluster">
        <button type="button" class="bds-button" data-size="small" data-variant="secondary" data-payment="${key}" aria-label="${action} ${id}">${action}</button>
        <button type="button" class="bds-button" data-size="small" data-variant="quiet" data-edit="${key}" aria-label="Edit ${id}">Edit</button>
      </div></dd>
    </div>`;
    })
    .join('');
}

function progressBar(item) {
  return `<progress max="100" value="${item.progress}" aria-label="${escape(item.client)} completion">${item.progress}%</progress>
    <p class="bds-meta">${item.progress}% complete · Target ${day(item.delivery)}</p>`;
}

export function inProgress() {
  const active = projects.filter((item) => item.progress < 100);
  return (
    active
      .map(
        (item) => `<li class="bds-stack" data-space="xs">
    <a class="bds-link bds-copy-small" href="#project-${item.key}">${escape(item.client)}</a>
    ${progressBar(item)}</li>`,
      )
      .join('') || '<li class="bds-utility">All projects delivered.</li>'
  );
}

export function cards() {
  return projects
    .map((item) => {
      const { key, client, name, progress, phase } = item;
      const related = ledger.filter((invoice) => invoice.projectKey === key);
      return `<article class="bds-card" id="project-${key}">
      <div class="bds-card-body bds-stack" data-space="sm">
        <div class="bds-stack" data-space="xs" data-align="start">
          <h3>${escape(client)}</h3>
          <span class="bds-tag" data-tone="${progress === 100 ? 'success' : 'info'}">${progress === 100 ? 'Delivered' : phase}</span>
        </div>
        <p class="bds-copy-small">${escape(name)}</p>
        ${progressBar(item)}
        <p class="bds-utility">${total(related.filter((i) => i.status !== 'paid'))} outstanding</p>
        <div class="bds-cluster">${related.map((i) => `<a class="bds-link bds-utility" href="#invoice-${i.key}">${i.id} · ${money(i.amount)}</a>`).join('')}</div>
        <div class="bds-cluster" data-studio-action hidden>
          <button class="bds-button" data-size="small" type="button" data-progress="${key}">Update progress</button>
          <button class="bds-button" data-size="small" data-variant="secondary" type="button" data-new="${key}">New invoice</button>
        </div>
      </div>
    </article>`;
    })
    .join('');
}

export function historyList(items) {
  return items
    .map(
      ({ target, text, time }) => `<li><div class="bds-stack" data-space="xs">
    <a class="bds-link bds-copy-small" href="#${target}">${escape(text)}</a>
    <p class="bds-meta bds-muted">${time}</p>
  </div></li>`,
    )
    .join('');
}
