import { issues as fixtureIssues, people, statuses } from './fixtures.js';
import { renderBoard } from './render.js';
import { enableBoardDrag } from './drag.js';
import { enhanceSectionNavigation } from '../navigation.js';
enhanceSectionNavigation();
const $ = (id) => document.getElementById(id);
const issues = structuredClone(fixtureIssues);
let editingId;
function render() {
  const term = $('issue-search').value.toLowerCase();
  const owner = $('owner-filter').value;
  const visible = issues.filter(
    (i) =>
      `${i.id} ${i.title} ${i.description}`.toLowerCase().includes(term) &&
      (owner === 'all' || i.assignee === owner),
  );
  $('board').innerHTML = renderBoard(visible);
  const points = issues.reduce((sum, i) => sum + i.points, 0);
  const done = issues.filter((i) => i.status === 'done').reduce((sum, i) => sum + i.points, 0);
  $('total-issues').textContent = issues.length;
  $('done-points').textContent = `${done} / ${points}`;
  $('sprint-progress').max = points;
  $('sprint-progress').value = done;
  $('sprint-progress').textContent = `${done} of ${points} points`;
  $('board-count').textContent = `${visible.length} of ${issues.length} issues`;
  $('board-empty').hidden = visible.length !== 0;
}
$('board').addEventListener('click', (event) => {
  const handle = event.target.closest('[data-drag-card]');
  if (handle && event.detail === 0) {
    const controls = handle.closest('article').querySelector('.demo-move');
    controls.open = true;
    controls.querySelector('[data-move]').focus();
    return;
  }
  const button = event.target.closest('[data-id]');
  if (!button) return;
  const issue = issues.find((i) => i.id === button.dataset.id);
  editingId = issue.id;
  $('issue-id').textContent = `${issue.id} / ${issue.type} / ${issue.points} points`;
  $('edit-title').value = issue.title;
  $('edit-description').value = issue.description;
  $('edit-status').value = issue.status;
  $('edit-owner').value = issue.assignee;
  $('edit-priority').value = issue.priority;
  $('issue-dialog').showModal();
});
$('issue-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!$('edit-title').value.trim()) {
    $('edit-title').setCustomValidity('Enter an issue title.');
    $('edit-title').reportValidity();
    return;
  }
  const data = Object.fromEntries(new FormData(event.currentTarget));
  data.title = data.title.trim();
  Object.assign(
    issues.find((i) => i.id === editingId),
    data,
  );
  $('issue-dialog').close();
  render();
  const replacement = [...document.querySelectorAll('[data-id]')].find(
    (button) => button.dataset.id === editingId,
  );
  (replacement || $('issue-search')).focus();
  $('board-notice').textContent = `${editingId} saved. Status: ${statuses[data.status]}.`;
});
$('create-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!$('new-title').value.trim()) {
    $('new-title').setCustomValidity('Enter an issue title.');
    $('new-title').reportValidity();
    return;
  }
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const id = `RL–${101 + issues.length}`;
  issues.unshift({
    ...data,
    title: data.title.trim(),
    id,
    points: Number(data.points),
    status: 'backlog',
    priority: 'medium',
  });
  $('issue-search').value = '';
  $('owner-filter').value = 'all';
  $('create-dialog').close();
  event.currentTarget.reset();
  render();
  $('board-notice').textContent = `${id} created in Backlog.`;
});
$('issue-search').addEventListener('input', render);
$('owner-filter').addEventListener('change', render);
function clearFilters() {
  $('issue-search').value = '';
  $('owner-filter').value = 'all';
  render();
  $('issue-search').focus();
}
$('clear-filters').addEventListener('click', clearFilters);
$('board-recover').addEventListener('click', clearFilters);
for (const id of ['new-title', 'edit-title'])
  $(id).addEventListener('input', () => $(id).setCustomValidity(''));
render();

function moveIssue(id, status, before) {
  const index = issues.findIndex((i) => i.id === id);
  if (index < 0) return;
  const [issue] = issues.splice(index, 1);
  issue.status = status;
  const at = before ? issues.findIndex((i) => i.id === before) : -1;
  if (at >= 0) issues.splice(at, 0, issue);
  else issues.push(issue);
  render();
  document.querySelector(`[data-id="${id}"]`)?.focus();
  $('board-notice').textContent = `${id} moved to ${statuses[status]}.`;
}
enableBoardDrag($('board'), moveIssue);
$('board').addEventListener('change', (event) => {
  const select = event.target.closest('[data-move]');
  if (select) moveIssue(select.dataset.move, select.value);
});
$('board').addEventListener('click', (event) => {
  const button = event.target.closest('[data-reorder]');
  if (!button) return;
  const id = button.dataset.reorder,
    issue = issues.find((i) => i.id === id),
    lane = issues.filter((i) => i.status === issue.status),
    index = lane.indexOf(issue);
  const before = button.dataset.direction === 'up' ? lane[index - 1]?.id : lane[index + 2]?.id;
  moveIssue(id, issue.status, before);
});
