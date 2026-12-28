import { people, statuses } from './fixtures.js';
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
export function renderBoard(issues) {
  return Object.entries(statuses)
    .map(([status, title]) => {
      const lane = issues.filter((i) => i.status === status);
      return `<section class="bds-lane" data-status="${status}" aria-label="${title}"><header class="bds-lane-header"><h2>${title}</h2><span class="bds-tag">${lane.length}</span></header><div class="bds-lane-body">${lane
        .map(
          (i, index) =>
            `<article class="bds-work-card demo-issue" draggable="true" data-issue-id="${i.id}"><div class="demo-flow"><span class="bds-meta bds-muted">${i.id}</span><button class="bds-icon-button bds-drag-handle" type="button" data-drag-card="${i.id}" aria-label="Move or drag ${escape(i.title)}" title="Drag to move; press Enter for Move controls"><svg aria-hidden="true" focusable="false" width="16" height="20" viewBox="0 0 16 20" fill="currentColor" pointer-events="none"><circle cx="5" cy="4" r="2"/><circle cx="11" cy="4" r="2"/><circle cx="5" cy="10" r="2"/><circle cx="11" cy="10" r="2"/><circle cx="5" cy="16" r="2"/><circle cx="11" cy="16" r="2"/></svg></button><span class="bds-tag" data-tone="${i.type === 'bug' ? 'danger' : 'info'}">${i.type}</span></div><button class="demo-issue-open" type="button" data-id="${i.id}">${escape(i.title)}</button><div class="demo-flow"><span class="bds-meta bds-muted">${i.priority} / ${i.points} pts</span><span class="bds-avatar" title="${people[i.assignee]}">${people[
              i.assignee
            ]
              .split(' ')
              .map((n) => n[0])
              .join(
                '',
              )}</span></div><details class="demo-move"><summary>Move</summary><div class="bds-stack" data-space="sm"><div class="bds-field"><label for="move-${i.id}">Move to lane</label><select id="move-${i.id}" data-move="${i.id}">${Object.entries(
              statuses,
            )
              .map(
                ([value, label]) =>
                  `<option value="${value}"${value === status ? ' selected' : ''}>${label}</option>`,
              )
              .join(
                '',
              )}</select></div><div class="bds-button-group" role="group" aria-label="Order ${escape(i.title)}"><button class="bds-button" data-variant="secondary" data-size="small" type="button" data-reorder="${i.id}" data-direction="up"${index === 0 ? ' disabled' : ''}>Earlier</button><button class="bds-button" data-variant="secondary" data-size="small" type="button" data-reorder="${i.id}" data-direction="down"${index === lane.length - 1 ? ' disabled' : ''}>Later</button></div></div></details></article>`,
        )
        .join(
          '',
        )}${!lane.length ? '<p class="bds-copy-small bds-muted">Drop an issue here, or use its Move controls.</p>' : ''}</div></section>`;
    })
    .join('');
}
