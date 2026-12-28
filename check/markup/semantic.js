// Source checks that are reliable without a layout engine. Keep document-wide
// assertions out of isolated fragments; resolve local relationships when present.
const allowedParents = {
  li: ['ul', 'ol', 'menu'],
  tr: ['thead', 'tbody', 'tfoot', 'table'],
  th: ['tr'],
  td: ['tr'],
  summary: ['details'],
  thead: ['table'],
  tbody: ['table'],
  tfoot: ['table'],
  legend: ['fieldset'],
  figcaption: ['figure'],
  optgroup: ['select'],
};
const refs = [
  'aria-labelledby',
  'aria-describedby',
  'aria-controls',
  'aria-errormessage',
  'aria-details',
  'aria-activedescendant',
  'aria-owns',
  'headers',
  'list',
  'form',
];
const interactive = (n) =>
  ['button', 'textarea', 'select', 'summary'].includes(n.tag) ||
  (n.tag === 'input' && n.attrs.type !== 'hidden') ||
  (n.tag === 'a' && 'href' in n.attrs);
const labelledControl = (n) =>
  ['input', 'select', 'textarea', 'button', 'meter', 'progress', 'output'].includes(n.tag) &&
  !(n.tag === 'input' && n.attrs.type === 'hidden');
export function checkHTML({ all, fragment, report, ids, named, content, within }) {
  const tag = (name) => all.filter((n) => n.tag === name);
  if (!fragment) {
    const [doc] = tag('!doctype'),
      [html] = tag('html');
    const titles = tag('title').filter((n) => !within(n, (p) => p.tag === 'svg'));
    if (
      tag('!doctype').length !== 1 ||
      !/^html(\s|$)/.test(doc?.text ?? '') ||
      tag('html').length !== 1 ||
      !html?.attrs.lang?.trim() ||
      titles.length !== 1 ||
      !titles[0]?.text?.trim() ||
      within(titles[0], (p) => p.tag === 'body')
    )
      report(html, 'html/document');
    if (
      !tag('meta').some(
        (n) =>
          n.attrs.name?.toLowerCase() === 'viewport' &&
          /\bwidth\s*=\s*device-width\b/i.test(n.attrs.content),
      )
    )
      report(html, 'html/viewport');
    if (tag('main').filter((n) => !('hidden' in n.attrs)).length > 1)
      report(tag('main')[1], 'html/nesting', 'Multiple visible main landmarks.');
  }
  const labels = new Set(
    tag('label')
      .filter((n) => n.attrs.for && content(n))
      .map((n) => n.attrs.for),
  );
  for (const n of all) {
    const { attrs: a, parent, tag: t } = n;
    if (n.duplicateAttribute) report(n.duplicateAttribute, 'html/attribute');
    if (n.unclosed) report(n, 'html/syntax', 'Missing end tag.');
    if ('id' in a && (!a.id || /[\t\n\f\r ]/.test(a.id) || ids.get(a.id) !== n))
      report(n, 'html/duplicate-id', null, 'id');
    if (
      (Object.hasOwn(allowedParents, t) &&
        (parent || !fragment) &&
        !allowedParents[t].includes(parent?.tag)) ||
      (['ol', 'ul', 'menu'].includes(parent?.tag) && !['li', 'script', 'template'].includes(t)) ||
      (t === 'form' && within(n, (p) => p.tag === 'form')) ||
      (interactive(n) && within(n, (p) => ['a', 'button', 'summary'].includes(p.tag))) ||
      (t === 'style' && within(n, (p) => p.tag === 'body') && !within(n, (p) => p.tag === 'svg'))
    )
      report(n, 'html/nesting');
    if (
      t === 'details' &&
      (n.children[0]?.tag !== 'summary' ||
        n.children.filter((x) => x.tag === 'summary').length !== 1)
    )
      report(n, 'html/nesting', 'Details need one leading summary.');
    for (const key of refs)
      if (
        key in a &&
        (!a[key].trim() ||
          (!fragment &&
            a[key]
              .trim()
              .split(/\s+/)
              .some((id) => !ids.has(id))))
      )
        report(n, 'html/reference', 'Unresolved ' + key + ' reference.', key);
    if (
      t === 'label' &&
      'for' in a &&
      (ids.has(a.for) ? !labelledControl(ids.get(a.for)) : !fragment)
    )
      report(n, 'html/reference', 'Label does not target a labelable control.', 'for');
    if (
      ('aria-label' in a || 'aria-labelledby' in a) &&
      ((['div', 'span', 'p', 'dl', 'code', 'strong', 'em'].includes(t) && !a.role) ||
        ['generic', 'none', 'presentation'].includes(a.role) ||
        ('aria-label' in a && !a['aria-label'].trim()))
    )
      report(n, 'html/aria-name', null, 'aria-label');
    if (
      ['textarea', 'select', 'input'].includes(t) &&
      !(t === 'input' && ['hidden', 'submit', 'reset', 'image', 'button'].includes(a.type)) &&
      !named(n) &&
      !labels.has(a.id) &&
      !within(n, (p) => p.tag === 'label' && content(p)) &&
      (!fragment || !a.id)
    )
      report(n, 'html/label');
    if (
      (t === 'button' || t === 'dialog' || t === 'summary') &&
      !named(n) &&
      !(t !== 'dialog' && content(n))
    )
      report(n, 'html/label');
    if ((t === 'img' || (t === 'input' && a.type === 'image')) && !('alt' in a))
      report(n, 'html/image-alt');
    if (
      t === 'input' &&
      a.type === 'password' &&
      !/(^|\s)(current-password|new-password)(\s|$)/.test(a.autocomplete)
    )
      report(n, 'html/password');
    if (/^h[1-6]$/.test(t) && !named(n) && !content(n)) report(n, 'html/heading');
    if ('commandfor' in a || 'command' in a) {
      const target = ids.get(a.commandfor),
        cmd = a.command?.toLowerCase();
      const dialog = ['show-modal', 'close', 'request-close'].includes(cmd);
      const popover = ['show-popover', 'hide-popover', 'toggle-popover'].includes(cmd);
      if (
        t !== 'button' ||
        !a.commandfor ||
        !cmd ||
        'popovertarget' in a ||
        (!target && !fragment) ||
        (target &&
          ((dialog && target.tag !== 'dialog') || (popover && !('popover' in target.attrs))))
      )
        report(n, 'html/command', null, 'commandfor');
    }
    if ('popovertarget' in a || 'popovertargetaction' in a) {
      const target = ids.get(a.popovertarget);
      if (
        !(t === 'button' || (t === 'input' && a.type === 'button')) ||
        !a.popovertarget ||
        (target ? !('popover' in target.attrs) : !fragment) ||
        ('popovertargetaction' in a && !['hide', 'show', 'toggle'].includes(a.popovertargetaction))
      )
        report(n, 'html/command', null, 'popovertarget');
    }
  }
}
