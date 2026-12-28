const pounds = (value) => '£' + value.toLocaleString('en-GB');

export function revenueBars({ bars, labels, scale }) {
  return bars
    .map(
      (v, i) =>
        `<div class="demo-bar-group"><span class="bds-label">${labels[i]}</span><span class="bds-meta">${(v / 1000).toFixed(1)}</span><div class="demo-bar" style="--bar:${(v / scale) * 100}%"></div></div>`,
    )
    .join('');
}

export function reportFigures(report) {
  const { revenue, comparison, projects, utilisation, bars, labels, scale } = report;
  const peak = bars.indexOf(Math.max(...bars));
  return `<dl class="bds-grid studio-metrics" data-layout="metrics">
    ${[
      ['Revenue', pounds(revenue)],
      ['Utilisation', utilisation + '%'],
      ['Projects delivered', projects],
    ]
      .map(
        ([label, value]) =>
          `<div class="bds-panel bds-stack" data-space="xs"><dt class="bds-label">${label}</dt><dd class="bds-metric-value">${value}</dd></div>`,
      )
      .join('')}
  </dl>
  <figure class="bds-panel bds-stack studio-chart" id="revenue">
    <figcaption class="bds-stack" data-space="xs">
      <span class="bds-ui">Revenue · GBP</span>
      <strong class="bds-copy-small">${comparison}</strong>
    </figcaption>
    <div class="studio-bars" aria-hidden="true">
    ${bars.map((amount, i) => `<div class="studio-bar" style="--bar:${(amount / scale) * 100}%" ${i === peak ? 'data-peak' : ''}><span class="bds-meta">${labels[i]}</span></div>`).join('')}
    </div>
    <p class="bds-utility">Peak: ${pounds(bars[peak])} in ${labels[peak]}. Scale: £0 to ${pounds(scale)}.</p>
  </figure>
  <details class="bds-disclosure" id="breakdown">
    <summary>Period breakdown</summary>
    <dl class="bds-summary-list">${labels.map((label, i) => `<div class="bds-summary-row"><dt>${label}</dt><dd>${pounds(bars[i])}</dd></div>`).join('')}</dl>
  </details>`;
}
