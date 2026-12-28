import { reports, invoices as fixtureInvoices } from './fixtures.js';
import { revenueBars } from './report.js';
const $ = (id) => document.getElementById(id);
const money = (n) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(n);
const invoices = structuredClone(fixtureInvoices);
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
function renderReport() {
  const report = reports[$('period').value];
  $('revenue').textContent = money(report.revenue);
  $('comparison').textContent = report.comparison;
  $('utilisation').textContent = `${report.utilisation}%`;
  $('project-count').textContent = String(report.projects).padStart(2, '0');
  $('project-period').textContent = `${report.label} / across 5 clients`;
  $('capacity-hours').textContent = `${Math.round(160 * (1 - report.utilisation / 100))}h`;
  $('capacity-meter').value = report.utilisation;
  $('capacity-label').textContent =
    `${report.utilisation}% booked · ${100 - report.utilisation}% breathing room`;
  $('chart-summary').textContent =
    `${report.label}. Six intervals, totalling ${money(report.revenue)}.`;
  $('chart-scale').textContent = `Scale 0–${money(report.scale)}`;
  const description = report.bars.map((v, i) => `${report.labels[i]}: ${money(v)}`).join('; ');
  $('revenue-chart').setAttribute(
    'aria-label',
    `${report.label} revenue: ${description}. Total ${money(report.revenue)}.`,
  );
  $('revenue-chart').innerHTML = revenueBars(report);
  $('chart-data').innerHTML = report.bars
    .map((v, i) => `<li>${report.labels[i]}: ${money(v)}</li>`)
    .join('');
}
function renderInvoices() {
  const term = $('invoice-search').value.toLowerCase();
  const status = $('invoice-status').value;
  const filtered = invoices.filter(
    (invoice) =>
      `${invoice.client} ${invoice.id} ${invoice.project}`.toLowerCase().includes(term) &&
      (status === 'all' || status === invoice.status),
  );
  $('invoice-rows').innerHTML = filtered
    .map(
      (invoice) =>
        `<tr><td><span class="demo-table-title">${escape(invoice.client)}</span><span class="bds-meta bds-muted">${escape(invoice.id)} / ${escape(invoice.project)}</span></td><td class="bds-nowrap">${new Date(`${invoice.due}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</td><td><span class="bds-tag" data-tone="${invoice.status === 'paid' ? 'success' : invoice.status === 'overdue' ? 'danger' : 'info'}">${invoice.status}</span></td><td data-align="end">${money(invoice.amount)}</td></tr>`,
    )
    .join('');
  $('invoice-count').textContent = `${filtered.length} of ${invoices.length} invoices`;
  $('invoice-empty').hidden = filtered.length > 0;
  const outstanding = invoices.filter((i) => i.status !== 'paid');
  $('outstanding').textContent = money(outstanding.reduce((sum, i) => sum + i.amount, 0));
  $('outstanding-note').textContent = `${outstanding.length} open invoices / all periods`;
}
$('period').addEventListener('change', renderReport);
$('invoice-search').addEventListener('input', renderInvoices);
$('invoice-status').addEventListener('change', renderInvoices);
$('invoice-clear').addEventListener('click', () => {
  $('invoice-search').value = '';
  $('invoice-status').value = 'all';
  renderInvoices();
  $('invoice-search').focus();
});
$('invoice-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  if (!form.get('client').trim()) {
    $('client').setCustomValidity('Enter a client name.');
    $('client').reportValidity();
    return;
  }
  invoices.unshift({
    id: `INV–${String(25 + invoices.length - fixtureInvoices.length).padStart(3, '0')}`,
    client: form.get('client').trim(),
    amount: Number(form.get('amount')),
    due: form.get('due'),
    status: 'sent',
    project: 'New commission',
  });
  $('invoice-search').value = '';
  $('invoice-status').value = 'all';
  renderInvoices();
  $('invoice-dialog').close();
  event.currentTarget.reset();
  $('invoice-feedback').hidden = false;
  $('invoice-notice').textContent = 'Invoice created. Added to the list and outstanding balance.';
});
$('client').addEventListener('input', () => $('client').setCustomValidity(''));
renderReport();
renderInvoices();
