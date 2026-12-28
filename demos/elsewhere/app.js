import { destinations, estimate } from './fixtures.js';
import { enhanceSectionNavigation } from '../navigation.js';
enhanceSectionNavigation();
const $ = (id) => document.getElementById(id);
const money = (n) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(n);
let state = 'planning';
let day = 0;
let mission;
function configuration() {
  return {
    destination: destinations.find((d) => d.id === $('destination').value),
    crew: Number($('crew').value),
    days: Number($('days').value),
  };
}
function renderPlan() {
  const config = configuration();
  const valid = $('mission-form').checkValidity();
  const { destination } = config;
  $('destination-name').textContent = destination.name;
  $('destination-coordinate').textContent = destination.coordinate;
  $('destination-description').textContent = destination.description;
  $('destination-atmosphere').textContent = destination.atmosphere;
  $('destination-specimen').textContent = destination.specimen;
  for (const button of document.querySelectorAll('[data-destination]')) {
    button.setAttribute('aria-pressed', String(button.dataset.destination === destination.id));
    button.disabled = state !== 'planning';
  }
  const totals = estimate(destination, config.crew, config.days);
  $('mission-cost').textContent = valid ? money(totals.cost) : '—';
  $('mission-risk').textContent = valid ? `${totals.risk}%` : '—';
  $('food-meter').value = totals.food;
  $('energy-meter').value = totals.energy;
  $('food-estimate').textContent = valid
    ? `${totals.food} portions / ${Math.round((totals.food / 640) * 100)}% of stores`
    : 'Enter valid crew and duration.';
  $('energy-estimate').textContent = valid
    ? `${totals.energy} units / ${Math.round((totals.energy / 600) * 100)}% of reserves`
    : 'Enter valid crew and duration.';
  const cleared = valid && totals.food <= 640 && totals.energy <= 600;
  $('launch-feedback').dataset.tone =
    state !== 'planning' ? 'info' : cleared ? 'success' : 'warning';
  $('review-launch').disabled = !cleared || state !== 'planning';
  $('launch-check').textContent =
    state !== 'planning'
      ? 'Expedition configuration locked. Reset to plan another journey.'
      : !valid
        ? 'Choose 1–8 crew and 2–18 days.'
        : cleared
          ? 'Supplies checked. You are cleared for a little adventure.'
          : 'Insufficient supplies. Reduce the crew, shorten the trip, or choose a nearer destination.';
  $('launch-summary').textContent =
    `${config.crew} crew. ${config.days} days. Destination: ${destination.name}. Budget ${money(totals.cost)}. Required: ${totals.food} portions and ${totals.energy} energy units.`;
}
function addEntry(label, text) {
  const item = document.createElement('li');
  const meta = document.createElement('span');
  meta.className = 'bds-label bds-muted';
  meta.textContent = label;
  const body = document.createElement('p');
  body.textContent = text;
  item.append(meta, body);
  $('journal').prepend(item);
}
function renderMission() {
  const stage = state === 'planning' ? 0 : state === 'complete' ? 2 : 1;
  [...$('mission-steps').children].forEach((item, index) => {
    item.toggleAttribute('aria-current', index === stage);
    if (index === stage) item.setAttribute('aria-current', 'step');
    item.dataset.state = index < stage ? 'complete' : 'upcoming';
    item.querySelector('.bds-meta').textContent =
      index < stage ? 'Complete' : index === stage ? 'Current step' : 'Upcoming';
  });
  $('mission-fields').disabled = state !== 'planning';
  $('advance').disabled = state !== 'travelling';
  $('pause').disabled = state === 'planning' || state === 'complete';
  $('pause').textContent = state === 'paused' ? 'Resume' : 'Pause';
  $('mission-badge').textContent = {
    planning: 'Planning',
    travelling: 'Under way',
    paused: 'Paused',
    complete: 'Returned safely',
  }[state];
  $('mission-badge').dataset.tone = {
    planning: 'info',
    travelling: 'info',
    paused: 'warning',
    complete: 'success',
  }[state];
  $('mission-state').textContent = {
    planning: 'Awaiting the unexpected.',
    travelling: 'A little further from ordinary.',
    paused: 'Taking in the view.',
    complete: 'Home, with a good story.',
  }[state];
  $('mission-day').textContent = mission
    ? `Day ${day} / ${mission.days} — ${mission.destination.name}`
    : 'Day 0 / Not yet departed';
  $('mission-progress').max = mission?.days || Number($('days').value) || 8;
  $('mission-progress').value = day;
  $('mission-progress').textContent = `${day} of ${mission?.days || 8} days`;
  $('remaining-supplies').textContent = mission
    ? `${Math.max(0, 640 - mission.crew * day * 6)} portions remaining · ${Math.max(0, Math.round(600 - (mission.totals.energy * day) / mission.days))} energy units remaining`
    : 'Vessel provisioned. No supplies consumed.';
  renderPlan();
}
for (const button of document.querySelectorAll('[data-destination]'))
  button.addEventListener('click', () => {
    $('destination').value = button.dataset.destination;
    renderPlan();
  });
$('mission-form').addEventListener('input', renderPlan);
$('mission-form').addEventListener('submit', (event) => event.preventDefault());
$('confirm-launch').addEventListener('click', () => {
  const config = configuration();
  const totals = estimate(config.destination, config.crew, config.days);
  if (
    !$('mission-form').checkValidity() ||
    totals.food > 640 ||
    totals.energy > 600 ||
    state !== 'planning'
  )
    return;
  mission = { ...config, totals };
  state = 'travelling';
  day = 0;
  $('launch-dialog').close();
  addEntry(
    'Departure / Day 0',
    `The Small Hours sets out for ${mission.destination.name}. ${mission.crew} curious people aboard.`,
  );
  renderMission();
  $('advance').focus();
});
$('advance').addEventListener('click', () => {
  if (state !== 'travelling') return;
  day += 1;
  if (day >= mission.days) {
    state = 'complete';
    addEntry(
      `Return / Day ${day}`,
      `Home safely. In the specimen drawer: ${mission.destination.specimen.toLowerCase()}. Some things are better for having been found.`,
    );
  } else
    addEntry(
      `Field note / Day ${day}`,
      mission.destination.events[(day - 1) % mission.destination.events.length],
    );
  renderMission();
  if (state === 'complete') $('reset').focus();
});
$('pause').addEventListener('click', () => {
  state = state === 'paused' ? 'travelling' : 'paused';
  addEntry(
    `Vessel log / Day ${day}`,
    state === 'paused'
      ? 'Engines resting. The crew takes in the view.'
      : 'The expedition continues.',
  );
  renderMission();
});
$('reset').addEventListener('click', () => {
  state = 'planning';
  day = 0;
  mission = undefined;
  $('mission-form').reset();
  $('journal').replaceChildren();
  addEntry('Port authority / 09:00', 'The vessel is ready. The destination is up to you.');
  renderMission();
  $('destination').focus();
});
renderMission();
