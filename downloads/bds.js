/** Optional BDS enhancements. No dependencies, globals, templates, or Shadow DOM. */
let generatedId = 0;
const identify = (node, prefix) => {
  if (node.id) return node.id;
  let id;
  do {
    id = `bds-${prefix}-${++generatedId}`;
  } while (document.getElementById(id));
  return (node.id = id);
};

function enhanceTabs(tabs) {
  if (tabs.dataset.enhanced) return;
  const list = tabs.querySelector('.bds-tab-list');
  if (!list) return;
  const links = [...list.querySelectorAll('a[href^="#"]')];
  const entries = links
    .map((link) => {
      let id = link.getAttribute('href').slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* Preserve a literal malformed fragment. */
      }
      return { link, panel: id ? tabs.querySelector(`#${CSS.escape(id)}`) : null };
    })
    .filter((item) => item.panel);
  if (!entries.length) return;
  const enabled = entries.filter(({ link }) => link.dataset.disabled !== 'true');
  if (!enabled.length) return;
  list.setAttribute('role', 'tablist');
  if (!list.hasAttribute('aria-label') && !list.hasAttribute('aria-labelledby'))
    list.setAttribute('aria-label', tabs.getAttribute('aria-label') || 'Sections');
  const vertical = tabs.dataset.orientation === 'vertical';
  list.setAttribute('aria-orientation', vertical ? 'vertical' : 'horizontal');
  const activate = (entry, focus = false) => {
    for (const item of entries) {
      const selected = item === entry;
      item.link.setAttribute('aria-selected', String(selected));
      item.link.tabIndex = selected ? 0 : -1;
      item.panel.hidden = !selected;
    }
    if (focus) entry.link.focus();
    tabs.dispatchEvent(
      new CustomEvent('bds:tab-change', { bubbles: true, detail: { panel: entry.panel.id } }),
    );
  };
  for (const entry of entries) {
    entry.link.setAttribute('role', 'tab');
    entry.link.setAttribute('aria-controls', identify(entry.panel, 'panel'));
    entry.panel.setAttribute('role', 'tabpanel');
    entry.panel.setAttribute('aria-labelledby', identify(entry.link, 'tab'));
    entry.panel.tabIndex = 0;
    if (entry.link.dataset.disabled === 'true') entry.link.setAttribute('aria-disabled', 'true');
    entry.link.addEventListener('click', (event) => {
      event.preventDefault();
      if (entry.link.dataset.disabled !== 'true') activate(entry);
    });
    entry.link.addEventListener('keydown', (event) => {
      const index = enabled.indexOf(entry);
      let next;
      if (event.key === 'Home') next = enabled[0];
      if (event.key === 'End') next = enabled.at(-1);
      const forward = vertical
        ? 'ArrowDown'
        : getComputedStyle(tabs).direction === 'rtl'
          ? 'ArrowLeft'
          : 'ArrowRight';
      const backward = vertical
        ? 'ArrowUp'
        : getComputedStyle(tabs).direction === 'rtl'
          ? 'ArrowRight'
          : 'ArrowLeft';
      if (event.key === forward) next = enabled[(index + 1) % enabled.length];
      if (event.key === backward) next = enabled[(index - 1 + enabled.length) % enabled.length];
      if (event.key === ' ' || event.key === 'Enter') next = entry;
      if (next && next.link.dataset.disabled !== 'true') {
        event.preventDefault();
        activate(next, true);
      }
    });
  }
  tabs.dataset.enhanced = 'true';
  activate(enabled.find(({ link }) => link.dataset.selected === 'true') || enabled[0]);
}

function enhanceShell(shell) {
  if (shell.dataset.enhanced) return;
  const sidebar = shell.querySelector(':scope > .bds-app-sidebar');
  if (!sidebar) return;
  const id = identify(sidebar, 'sidebar');
  const marker = document.createComment('BDS sidebar home');
  sidebar.before(marker);
  const dialog = document.createElement('dialog');
  dialog.className = 'bds-sidebar-dialog';
  dialog.setAttribute('aria-label', sidebar.getAttribute('aria-label') || 'Application navigation');
  shell.append(dialog);
  // Keep this viewport threshold aligned with the shell CSS (60rem).
  const narrow = matchMedia('(width < 60rem)');
  let invoker;
  let returnScroll;
  let modalRevision = 0;
  const sync = () => {
    for (const button of shell.querySelectorAll('[data-bds-shell-toggle],[data-bds-shell-open]')) {
      button.setAttribute('aria-controls', id);
      button.setAttribute(
        'aria-expanded',
        String(
          dialog.open ||
            (!narrow.matches && !['collapsed', 'hidden'].includes(shell.dataset.sidebarState)),
        ),
      );
    }
    for (const button of shell.querySelectorAll('[data-bds-shell-toggle]')) {
      const collapsed = shell.dataset.sidebarState === 'collapsed';
      button.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
      button.title = button.getAttribute('aria-label');
    }
    for (const button of shell.querySelectorAll('[data-bds-shell-open]')) {
      const visible = !narrow.matches && shell.dataset.sidebarState !== 'hidden';
      button.setAttribute('aria-label', visible ? 'Hide sidebar' : 'Show sidebar');
      button.title = button.getAttribute('aria-label');
    }
    for (const button of shell.querySelectorAll('[data-bds-shell-maximize]')) {
      const maximized = dialog.hasAttribute('data-maximized');
      button.setAttribute('aria-label', maximized ? 'Restore sidebar' : 'Maximise sidebar');
      button.setAttribute('aria-pressed', String(maximized));
      button.title = button.getAttribute('aria-label');
      button.toggleAttribute('data-maximized', maximized);
    }
  };
  const open = (maximized, button) => {
    modalRevision++;
    const opening = !dialog.open;
    if (opening) {
      returnScroll = { left: scrollX, top: scrollY, behavior: 'instant' };
      invoker = button;
    }
    dialog.toggleAttribute('data-maximized', maximized);
    dialog.append(sidebar);
    if (!dialog.open) dialog.showModal();
    sync();
    if (opening) sidebar.querySelector('[data-bds-shell-close]')?.focus();
  };
  dialog.addEventListener('close', async () => {
    const revision = ++modalRevision;
    // Keep the same sidebar DOM inside the exiting top layer until its CSS motion ends.
    await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
    if (dialog.open || modalRevision !== revision) return;
    marker.after(sidebar);
    dialog.removeAttribute('data-maximized');
    sync();
    if (invoker?.isConnected) invoker.focus({ preventScroll: true });
    if (returnScroll) window.scrollTo(returnScroll);
  });
  shell.addEventListener('click', (event) => {
    const groupSummary = event.target.closest('.bds-nav-group > summary');
    if (groupSummary && shell.dataset.sidebarState === 'collapsed' && !narrow.matches) {
      // A rail group cannot expose indented children at rail width: expand the same sidebar.
      event.preventDefault();
      shell.dataset.motionReady = 'true';
      shell.dataset.sidebarState = 'expanded';
      groupSummary.parentElement.open = true;
      sync();
    }
    const button = event.target.closest('button');
    if (button?.hasAttribute('data-bds-shell-toggle')) {
      shell.dataset.motionReady = 'true';
      shell.dataset.sidebarState =
        shell.dataset.sidebarState === 'collapsed' ? 'expanded' : 'collapsed';
      sync();
    } else if (button?.hasAttribute('data-bds-shell-open')) {
      if (narrow.matches) open(false, button);
      else {
        shell.dataset.motionReady = 'true';
        shell.dataset.sidebarState =
          shell.dataset.sidebarState === 'hidden' ? 'expanded' : 'hidden';
        sync();
      }
    } else if (button?.hasAttribute('data-bds-shell-maximize')) {
      if (dialog.open && dialog.hasAttribute('data-maximized')) {
        if (narrow.matches) {
          dialog.removeAttribute('data-maximized');
          sync();
        } else dialog.close();
      } else open(true, button);
    } else if (button?.hasAttribute('data-bds-shell-close')) {
      if (dialog.open) dialog.close();
      else {
        shell.dataset.motionReady = 'true';
        shell.dataset.sidebarState = 'hidden';
        sync();
        shell.querySelector('[data-bds-shell-open]')?.focus({ preventScroll: true });
      }
    }
    if (dialog.open && event.target.closest('.bds-side-nav a[href]')) {
      // Navigation owns the next focus/scroll position; dismissal does not.
      invoker = null;
      returnScroll = null;
      dialog.close();
    }
  });
  narrow.addEventListener('change', () => {
    if (dialog.open) dialog.close();
    sync();
  });
  shell.dataset.sidebarState ||= 'expanded';
  shell.dataset.enhanced = 'true';
  // Local section links describe the chosen URL fragment, not the page's global section.
  // Page-link current states are authored by the server/build and are never overwritten.
  const sectionLinks = [...sidebar.querySelectorAll('.bds-side-nav a[href^="#"]')];
  const initialSection = sectionLinks.find((link) => link.hasAttribute('aria-current'));
  const syncLocation = () => {
    const active = location.hash
      ? sectionLinks.find((link) => link.hash === location.hash)
      : initialSection;
    for (const link of sectionLinks) {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    for (
      let ancestor = active?.parentElement;
      ancestor && ancestor !== sidebar;
      ancestor = ancestor.parentElement
    ) {
      if (ancestor.matches('details.bds-nav-group')) ancestor.open = true;
    }
  };
  if (sectionLinks.length) {
    window.addEventListener('hashchange', syncLocation);
    syncLocation();
  }
  sync();
}

// Switching a list is not navigation. Leave all links in flow until enhanced.
function enhanceRail(rail, pane, reveal) {
  const groups = [];
  for (const button of rail.querySelectorAll('button[aria-controls]')) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel || !pane.querySelector('.bds-scroll-region')?.contains(panel)) continue;
    button.hidden = false;
    groups.push({ button, panel });
    button.addEventListener('click', () => {
      select(panel);
      reveal();
    });
  }
  if (!groups.length) return;
  function select(chosen) {
    for (const { button, panel } of groups) {
      panel.hidden = panel !== chosen;
      button.setAttribute('aria-pressed', String(panel === chosen));
    }
  }
  const initial = pane.querySelector('a[aria-current]');
  function followLocation() {
    const current = location.hash
      ? pane.querySelector(`a[href="${CSS.escape(location.hash)}"]`)
      : initial;
    const match = groups.find(({ panel }) => panel.contains(current));
    if (!match) return;
    select(match.panel);
    for (const link of pane.querySelectorAll('a[aria-current="location"]'))
      link.removeAttribute('aria-current');
    if (current.hash) current.setAttribute('aria-current', 'location');
  }
  select(groups[0].panel);
  followLocation();
  window.addEventListener('hashchange', followLocation);
}

// A viewport workspace is independent of the existing single-sidebar shell.
// Move the real panes only on mode changes, not on every open or close.
function enhanceWorkspace(root) {
  if (root.dataset.enhanced) return;
  const main = root.querySelector(':scope > main.bds-pane');
  if (!main) return;
  root.dataset.enhanced = 'true';
  const rail = root.querySelector(':scope > .bds-rail');
  const panes = [];
  for (const pane of root.querySelectorAll(':scope > .bds-pane[data-side]')) {
    const start = pane.dataset.side === 'start';
    const toggle = root.querySelector(`[data-bds-pane-toggle="${CSS.escape(pane.id)}"]`);
    const close = pane.querySelector('[data-bds-pane-close]');
    if (!pane.id || !toggle || !close) continue;
    toggle.setAttribute('aria-controls', pane.id);
    let compact = false;
    const dialog = document.createElement('dialog');
    const visible = () => (compact ? dialog.open : !pane.inert);
    const sync = () => toggle.setAttribute('aria-expanded', String(visible()));
    function show(open, focus = true) {
      if (focus) root.dataset.motionReady = 'true';
      if (compact) {
        if (open && !dialog.open) dialog.showModal();
        else if (!open && dialog.open) dialog.close();
      } else {
        // Remove closed controls from keyboard navigation immediately, even during exit.
        pane.inert = !open;
      }
      sync();
      if (focus) (open ? close : toggle).focus({ preventScroll: true });
    }
    toggle.addEventListener('click', () => show(!visible()));
    if (start && rail)
      enhanceRail(rail, pane, () => {
        if (!visible()) show(true, false);
        pane.querySelector('.bds-scroll-region')?.scrollTo({ top: 0, behavior: 'instant' });
      });
    close.addEventListener('click', () => show(false));
    pane.addEventListener('keydown', (event) => {
      if (
        !compact &&
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        !pane.querySelector(':popover-open,dialog[open]')
      ) {
        event.preventDefault();
        show(false);
      }
    });
    show(start, false);
    const nodes = start && rail ? [rail, pane] : [pane];
    dialog.className = 'bds-drawer bds-pane-dialog';
    dialog.dataset.side = pane.dataset.side;
    dialog.setAttribute(
      'aria-label',
      pane.getAttribute('aria-label') || (start ? 'Navigation' : 'Tools'),
    );
    pane.after(dialog);
    let docked = true;
    dialog.addEventListener('close', sync);
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      show(false);
    });
    dialog.addEventListener('click', (event) => {
      if (!event.defaultPrevented && event.target.closest('a[href]')) show(false, false);
    });
    panes.push((width) => {
      // A tool is modal only when it covers the whole screen.
      const next = width < (start ? 60 : 30);
      if (next === compact) return;
      const active = document.activeElement;
      const inside = nodes.some((node) => node.contains(active));
      if (!compact) docked = visible();
      const keepOpen =
        visible() && (!start || inside) && (!next || !root.querySelector('dialog:modal'));
      if (dialog.open) dialog.close();
      compact = next;
      pane.inert = false;
      if (compact) dialog.append(...nodes);
      else dialog.before(...nodes);
      show(start && !compact ? docked || keepOpen : keepOpen, false);
      if (inside) (visible() ? active : toggle).focus({ preventScroll: true });
    });
  }
  // A rem-sized observer also picks up changes to the user's base font size.
  const unit = document.createElement('span');
  unit.className = 'bds-workspace-unit';
  unit.setAttribute('aria-hidden', 'true');
  root.append(unit);
  function layout() {
    const width = root.clientWidth / unit.getBoundingClientRect().width;
    for (const update of panes) update(width);
  }
  const observer = new ResizeObserver(layout);
  observer.observe(root);
  observer.observe(unit);
  layout();
}

function enhanceGroup(group) {
  if (group.dataset.enhanced) return;
  const buttons = [...group.querySelectorAll('button[aria-pressed]')].filter(
    (button) => !button.disabled,
  );
  if (!buttons.length) return;
  const choose = (button) => {
    for (const item of buttons) {
      item.setAttribute('aria-pressed', String(item === button));
      item.tabIndex = item === button ? 0 : -1;
    }
    group.dispatchEvent(
      new CustomEvent('bds:selection-change', {
        bubbles: true,
        detail: { value: button.dataset.value || button.textContent.trim() },
      }),
    );
  };
  for (const [index, button] of buttons.entries()) {
    button.addEventListener('click', () => choose(button));
    button.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'Home') next = buttons[0];
      if (event.key === 'End') next = buttons.at(-1);
      const vertical = group.dataset.orientation === 'vertical';
      const rtl = getComputedStyle(group).direction === 'rtl';
      if (event.key === (vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight'))
        next = buttons[(index + 1) % buttons.length];
      if (event.key === (vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft'))
        next = buttons[(index - 1 + buttons.length) % buttons.length];
      if (next) {
        event.preventDefault();
        choose(next);
        next.focus();
      }
    });
  }
  choose(buttons.find((button) => button.getAttribute('aria-pressed') === 'true') || buttons[0]);
  group.dataset.enhanced = 'true';
}

export function enhance(root = document) {
  const matching = (selector) => [
    ...(root.matches?.(selector) ? [root] : []),
    ...root.querySelectorAll(selector),
  ];
  matching('[data-bds-tabs]').forEach(enhanceTabs);
  matching('[data-bds-shell]').forEach(enhanceShell);
  matching('[data-bds-workspace]').forEach(enhanceWorkspace);
  matching('[data-bds-selection]').forEach(enhanceGroup);
}

enhance();
