export function checkComposition(ctx) {
  const {
    all,
    contract: c,
    report,
    find,
    has,
    within,
    descendants,
    named,
    fragment,
    enhancement,
    live,
  } = ctx;
  const modulePresent = all.some(
    (n) =>
      n.tag === 'script' &&
      n.attrs.type?.toLowerCase() === 'module' &&
      (enhancement === 'module'
        ? n.attrs.src?.trim() || n.text?.trim()
        : /(?:^|\/)bds\.js(?:[?#]|$)/.test(n.attrs.src ?? '')),
  );
  const widgets = Object.entries(c.hooks).filter(([, h]) => h.controller);
  for (const n of all) {
    const enhanced = live && 'data-enhanced' in n.attrs;
    for (const [key, h] of widgets) {
      if (
        !h.owners.some((owner) => has(n, owner)) ||
        (!(key in n.attrs) && key === 'data-bds-selection')
      )
        continue;
      if (!(key in n.attrs) || (!live && 'data-enhanced' in n.attrs))
        report(n, 'bds/enhancement', 'Missing controller hook or authored enhancement state.');
      else if (live) {
        if (!enhanced && enhancement !== 'native')
          report(n, 'bds/enhancement', 'Expected the controller to initialise this component.');
      } else if (!fragment && ['auto', 'module'].includes(enhancement) && !modulePresent)
        report(n, 'bds/enhancement', 'No BDS module import or explicit integration evidence.');
    }
    for (const owner of n.classes) {
      const meta = Object.hasOwn(c.classes, owner) ? c.classes[owner] : undefined;
      for (const [key, [min, max]] of Object.entries(meta?.children ?? {})) {
        // Responsive enhancement moves the same children into native dialogs.
        const count = logicalChildren(n, has, enhanced).filter((x) => has(x, key)).length;
        if (count < min || count > max)
          report(
            n,
            'bds/children',
            'Invalid number of ' + key + ' children of ' + owner + '.',
            null,
            min === max ? 'Exactly ' + min : 'Between ' + min + ' and ' + max,
          );
      }
    }
    if (has(n, 'bds-app-shell') || has(n, 'bds-workspace')) {
      if (within(n, (p) => has(p, 'bds-app-shell') || has(p, 'bds-workspace')))
        report(n, 'bds/shell-nesting');
    }
    if (has(n, 'bds-app-shell')) {
      const children = logicalChildren(n, has, enhanced);
      const sidebar = children.find((p) => has(p, 'bds-app-sidebar'));
      const main = children.find((p) => has(p, 'bds-app-main'));
      const hook = (root, k) =>
        root && descendants(root, (x) => x.tag === 'button' && k in x.attrs && named(x));
      if (
        !sidebar ||
        !main ||
        !named(sidebar) ||
        !hook(main, 'data-bds-shell-open').length ||
        !hook(sidebar, 'data-bds-shell-close').some(
          (x) => has(x, 'bds-close') && within(x, (p) => has(p, 'bds-sidebar-heading')),
        )
      )
        report(n, 'bds/shell-controls');
    }
    if (has(n, 'bds-workspace')) workspace(n, ctx, enhanced);
    if (has(n, 'bds-tabs')) tabs(n, ctx, enhanced);
    if ('data-bds-selection' in n.attrs) {
      const buttons = descendants(n, (x) => x.tag === 'button');
      if (
        buttons.filter((x) => x.attrs['aria-pressed'] === 'true' && !('disabled' in x.attrs))
          .length !== 1 ||
        buttons.some(
          (x) =>
            !['true', 'false'].includes(x.attrs['aria-pressed']) ||
            x.attrs.type !== 'button' ||
            (x.attrs['aria-pressed'] === 'true' && 'disabled' in x.attrs),
        )
      )
        report(n, 'bds/selection');
    }
    if (has(n, 'bds-close')) {
      const overlay = within(n, (x) => x.tag === 'dialog' || 'popover' in x.attrs);
      if (overlay && !has(overlay, 'bds-sidebar-dialog') && !has(overlay, 'bds-pane-dialog')) {
        const a = n.attrs;
        const close =
          a.commandfor === overlay.attrs.id && ['close', 'request-close'].includes(a.command);
        const hide = a.popovertarget === overlay.attrs.id && a.popovertargetaction === 'hide';
        const form =
          a.type === 'submit' && within(n, (x) => x.tag === 'form' && x.attrs.method === 'dialog');
        if (!overlay.attrs.id || (!close && !hide && !form)) report(n, 'bds/close-target');
      }
    }
    if (n.tag === 'nav') {
      const current = descendants(
        n,
        (x) => 'aria-current' in x.attrs && within(x, (p) => p.tag === 'nav') === n,
      );
      if (
        current.length > 1 ||
        current.some(
          (x) =>
            x.attrs['aria-current'] === 'false' ||
            (!live && within(x, (p) => has(p, 'bds-nav-group') && !('open' in p.attrs))),
        )
      )
        report(n, 'bds/navigation');
    }
  }
  const names = new Set();
  for (const group of find('bds-accordion')) {
    const sections = group.children.filter((n) => n.tag === 'details');
    const local = new Set(sections.map((n) => n.attrs.name).filter(Boolean));
    if (
      !sections.length ||
      sections.length !== group.children.length ||
      [...local].some((name) => names.has(name))
    )
      report(group, 'bds/accordion');
    for (const name of local) names.add(name);
  }
}

function logicalChildren(n, has, enhanced) {
  if (!enhanced) return n.children;
  return n.children.flatMap((child) =>
    has(child, 'bds-pane-dialog') || has(child, 'bds-sidebar-dialog') ? child.children : [child],
  );
}

function workspace(root, { has, ids, report, descendants, within, named, content }, enhanced) {
  const parts = logicalChildren(root, has, enhanced).filter(
    (n) => has(n, 'bds-pane') || has(n, 'bds-rail'),
  );
  const order = parts
    .map((n) =>
      has(n, 'bds-rail')
        ? 'R'
        : n.tag === 'main' && !('data-side' in n.attrs)
          ? 'M'
          : n.tag === 'aside' && n.attrs['data-side'] === 'start'
            ? 'S'
            : n.tag === 'aside' && n.attrs['data-side'] === 'end'
              ? 'E'
              : '?',
    )
    .join('');
  if (!/^R?S?ME?$/.test(order)) report(root, 'bds/pane-order');
  const start = parts[order.indexOf('S')],
    main = parts[order.indexOf('M')],
    rail = parts[order.indexOf('R')];
  const toggles = descendants(root, (n) => 'data-bds-pane-toggle' in n.attrs);
  for (const pane of parts.filter((n) => has(n, 'bds-pane') && n !== main)) {
    const key = pane.attrs.id;
    const close = descendants(pane, (n) => 'data-bds-pane-close' in n.attrs);
    const matches = toggles.filter((n) => n.attrs['data-bds-pane-toggle'] === key);
    const toggle = matches[0];
    if (
      !key ||
      !named(pane) ||
      'hidden' in pane.attrs ||
      ids.get(key) !== pane ||
      matches.length !== 1 ||
      !(named(toggle) || content(toggle)) ||
      toggle.tag !== 'button' ||
      toggle.attrs.type !== 'button' ||
      !within(toggle, (p) => p === main) ||
      within(toggle, (p) => has(p, 'bds-scroll-region')) ||
      close.length !== 1 ||
      !has(close[0], 'bds-close') ||
      !named(close[0]) ||
      !within(close[0], (p) => has(p, 'bds-pane-header'))
    )
      report(pane, 'bds/pane-controls');
  }
  for (const toggle of toggles)
    if (
      !parts.some((n) => n.tag === 'aside' && n.attrs.id === toggle.attrs['data-bds-pane-toggle'])
    )
      report(toggle, 'bds/pane-controls');
  if (!rail) return;
  const used = new Set();
  const buttons = descendants(rail, (n) => n.tag === 'button');
  for (const button of buttons) {
    const a = button.attrs,
      target = ids.get(a['aria-controls']);
    const scroller = target && within(target, (p) => has(p, 'bds-scroll-region'));
    if (
      !start ||
      !scroller ||
      scroller.parent !== start ||
      used.has(target) ||
      a.type !== 'button' ||
      !(named(button) || content(button)) ||
      'href' in a ||
      !descendants(target, (n) => n.tag === 'a' && n.attrs.href).length
    ) {
      report(button, 'bds/rail-target', null, 'aria-controls');
      continue;
    }
    used.add(target);
    if (
      enhanced
        ? 'hidden' in a || a['aria-pressed'] !== String(!('hidden' in target.attrs))
        : !('hidden' in a) || 'hidden' in target.attrs
    )
      report(button, 'bds/rail-state');
  }
  if (
    enhanced &&
    buttons.length &&
    buttons.filter((n) => n.attrs['aria-pressed'] === 'true').length !== 1
  )
    report(rail, 'bds/rail-state');
  for (const link of descendants(rail, (n) => n.tag === 'a'))
    if (!link.attrs.href?.trim() || 'aria-controls' in link.attrs) report(link, 'bds/rail-target');
}

function tabs(root, { descendants, has, ids, report, within }, enhanced) {
  const list = root.children.find((n) => has(n, 'bds-tab-list'));
  if (!list) return;
  const links = descendants(list, (n) => n.tag === 'a');
  const panels = descendants(
    root,
    (n) => 'data-tab-panel' in n.attrs && within(n, (p) => has(p, 'bds-tabs')) === root,
  );
  const used = new Set();
  for (const link of links) {
    const href = link.attrs.href;
    let id;
    if (href?.startsWith('#'))
      try {
        id = decodeURIComponent(href.slice(1));
      } catch {
        /* invalid fragment below */
      }
    const panel = ids.get(id);
    if (!panel || !panels.includes(panel) || used.has(panel)) {
      report(link, 'bds/tab-target', null, 'href');
      continue;
    }
    used.add(panel);
    if (enhanced) {
      const selected = link.attrs['aria-selected'] === 'true';
      if (
        link.attrs.role !== 'tab' ||
        link.attrs['aria-controls'] !== id ||
        panel.attrs.role !== 'tabpanel' ||
        panel.attrs['aria-labelledby'] !== link.attrs.id ||
        selected === Object.hasOwn(panel.attrs, 'hidden') ||
        link.attrs.tabindex !== (selected ? '0' : '-1')
      )
        report(link, 'bds/tab-state');
    } else if ('hidden' in panel.attrs) report(panel, 'bds/tab-state');
  }
  if (!links.length || panels.length !== used.size) report(root, 'bds/tab-target');
  const chosen = links.filter(
    (n) => n.attrs[enhanced ? 'aria-selected' : 'data-selected'] === 'true',
  );
  if (
    chosen.length > 1 ||
    chosen.some((n) => n.attrs['data-disabled'] === 'true') ||
    !links.some((n) => n.attrs['data-disabled'] !== 'true') ||
    (enhanced && (chosen.length !== 1 || list.attrs.role !== 'tablist'))
  )
    report(list, 'bds/tab-state');
}
