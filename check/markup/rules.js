import { markupRules } from './catalog.js';
import { checkHTML } from './semantic.js';
import { checkComposition } from './composition.js';

export { markupRules };

function requireFact(condition, description) {
  if (!condition) throw new Error('Invalid BDS contract: ' + description);
}
function unique(values) {
  return (
    Array.isArray(values) &&
    values.length > 0 &&
    values.every((v) => typeof v === 'string') &&
    new Set(values).size === values.length
  );
}

// Shared by the authoring build and the consumer kit resolver. No registry
// code or executable selector is loaded from the kit.
export function validateContract(c, components, tokens) {
  requireFact(
    c?.schemaVersion === 1 &&
      c.classes &&
      c.hooks &&
      c.variants &&
      c.relationships &&
      c.globalModifiers,
    'missing metadata',
  );
  const ids = components.map((v) => v.id);
  requireFact(
    unique(ids) && Object.keys(c.variants).length === ids.length,
    'orphan or duplicate variant',
  );
  requireFact(
    unique(c.tokens) &&
      c.tokens.length === tokens.length &&
      tokens.every((t, i) => c.tokens[i] === t.name),
    'token inventory mismatch',
  );
  for (const item of components) {
    const v = c.variants[item.id];
    requireFact(
      v?.reference === item.url &&
        v.group === item.group &&
        JSON.stringify(v.requires) === JSON.stringify(item.requires) &&
        Array.isArray(v.classes),
      'inventory mismatch: ' + item.id,
    );
    requireFact(
      v.classes.length === new Set(v.classes).size,
      'duplicate variant class: ' + item.id,
    );
    for (const name of v.classes)
      requireFact(c.classes[name]?.variants.includes(item.id), 'orphan class ' + name);
  }
  for (const [id, meta] of Object.entries(c.classes)) {
    requireFact(/^bds-[a-z\d-]+$/.test(id) && unique(meta.variants), 'no examples: ' + id);
    if (meta.generatedBy)
      requireFact(
        c.classes[meta.generatedBy] && !c.classes[meta.generatedBy].generatedBy,
        'missing runtime owner ' + id,
      );
    for (const variant of meta.variants)
      requireFact(
        c.variants[variant]?.classes.includes(meta.generatedBy || id),
        'missing variant ' + variant,
      );
    if (meta.elements) requireFact(unique(meta.elements), 'element allowlist: ' + id);
    for (const [key, values] of Object.entries(meta.modifiers || {}))
      requireFact(
        /^data-(?!bds-)[a-z\d-]+$/.test(key) &&
          !Object.hasOwn(c.globalModifiers, key) &&
          unique(values),
        'conflicting modifier ' + key,
      );
    for (const [child, range] of Object.entries(meta.children || {})) {
      requireFact(
        child !== id &&
          Object.hasOwn(c.classes, child) &&
          Array.isArray(range) &&
          range.length === 2 &&
          range.every(Number.isSafeInteger) &&
          range[0] >= 0 &&
          range[1] >= range[0],
        'impossible relation ' + id + ' > ' + child,
      );
    }
  }
  const visiting = new Set(),
    complete = new Set();
  function visit(id) {
    requireFact(!visiting.has(id), 'cyclic required child ' + id);
    if (complete.has(id)) return;
    visiting.add(id);
    for (const [key, [min]] of Object.entries(c.classes[id].children || {}))
      if (min > 0) visit(key);
    visiting.delete(id);
    complete.add(id);
  }
  for (const id of Object.keys(c.classes)) visit(id);
  for (const [name, values] of Object.entries(c.globalModifiers))
    requireFact(name.startsWith('data-') && unique(values), 'invalid global modifier ' + name);
  for (const [name, h] of Object.entries(c.hooks)) {
    requireFact(
      name.startsWith('data-bds-') &&
        unique(h.owners) &&
        h.owners.every((o) => Object.hasOwn(c.classes, o)),
      'unrecognised owner ' + name,
    );
    if (h.controller)
      requireFact(
        h.owners.length === 1 && unique(h.controller.transitions),
        'invalid controller ' + name,
      );
  }
  for (const [id, rules] of Object.entries(c.relationships)) {
    requireFact(Object.hasOwn(c.classes, id) && unique(rules), 'relationship owner ' + id);
    for (const rule of rules) requireFact(Object.hasOwn(markupRules, rule), 'unknown rule ' + rule);
  }
  return c;
}

function context({ nodes, contract, file, live, scope, enhancement, checks }) {
  const findings = [];
  const ids = new Map(),
    byClass = new Map();
  const all = nodes.map((node, index) => ({
    ...node,
    index,
    classes: (node.attrs.class || '').split(/\s+/).filter(Boolean),
    children: [],
  }));
  for (const n of all) {
    n.parent = all[n.parent];
    n.parent?.children.push(n);
    if (n.attrs.id && !ids.has(n.attrs.id)) ids.set(n.attrs.id, n);
    for (const key of n.classes) {
      if (!byClass.has(key)) byClass.set(key, []);
      byClass.get(key).push(n);
    }
  }
  function report(node, rule, message, attr, expected) {
    const info = markupRules[rule];
    if (!checks.includes(info.check)) return;
    const pos = node?.positions?.[attr] || node;
    const variant = rule.startsWith('bds/rail-')
      ? 'workspace-rail-sidebar'
      : node?.classes?.map((c) => contract?.classes?.[c]?.variants?.[0]).find(Boolean);
    const reference = contract?.variants?.[variant]?.reference;
    findings.push({
      rule,
      ...info,
      message: message || info.expected,
      expected: expected || info.expected,
      file,
      line: pos?.line || 1,
      column: pos?.column || 1,
      ...(node?.locator ? { locator: node.locator } : {}),
      ...(reference ? { reference } : {}),
    });
  }
  const has = (n, c) => n?.classes.includes(c);
  function within(n, predicate) {
    for (let p = n?.parent; p; p = p.parent) if (predicate(p)) return p;
  }
  const find = (c) => byClass.get(c) || [];
  function descendants(root, predicate) {
    const matches = [];
    const pending = root.children.toReversed();
    while (pending.length) {
      const n = pending.pop();
      if (predicate(n)) matches.push(n);
      for (let i = n.children.length - 1; i >= 0; i--) pending.push(n.children[i]);
    }
    return matches;
  }
  const named = (n) =>
    Boolean(
      n?.attrs['aria-label']?.trim() ||
      n?.attrs['aria-labelledby']?.trim() ||
      n?.attrs.title?.trim(),
    );
  function content(n) {
    if (n.attrs['aria-hidden'] === 'true') return false;
    return !!(n.text?.trim() || n.attrs.alt?.trim() || n.children.some(content));
  }
  return {
    all,
    findings,
    report,
    ids,
    has,
    within,
    find,
    descendants,
    named,
    content,
    contract,
    live,
    fragment: scope !== 'document',
    enhancement,
  };
}

function checkComponents({
  all,
  contract: c,
  report,
  live,
  has,
  within,
  content,
  named,
  descendants,
}) {
  const modifiers = new Set(
    Object.values(c.classes).flatMap((meta) => Object.keys(meta.modifiers ?? {})),
  );
  for (const n of all) {
    const a = n.attrs;
    if (n.tag.startsWith('bds-')) report(n, 'bds/legacy-tag');
    const owners = n.classes.filter((k) => k.startsWith('bds-'));
    for (const name of owners) {
      const meta = c.classes[name];
      if (!meta) {
        report(n, 'bds/unknown-class', live ? null : 'Unknown BDS class: ' + name, 'class');
        continue;
      }
      if (meta.generatedBy && !live) report(n, 'bds/generated', null, 'class');
      if (meta.elements && !meta.elements.includes(n.tag))
        report(
          n,
          'bds/element',
          'Incorrect element for ' + name,
          'class',
          meta.elements.join(' or '),
        );
    }
    for (const [k, v] of Object.entries(a)) {
      if (k.startsWith('data-bds-')) {
        const hook = c.hooks[k];
        if (
          !hook ||
          !hook.owners.some((cls) => has(n, cls)) ||
          (!hook.controller && n.tag !== 'button')
        )
          report(n, 'bds/hook', live ? null : 'Invalid hook or incorrect owner: ' + k, k);
        continue;
      }
      if (!k.startsWith('data-')) continue;
      let values = c.globalModifiers[k];
      if (!values && owners.length && modifiers.has(k)) {
        if (
          k === 'data-align' &&
          ['th', 'td'].includes(n.tag) &&
          within(n, (x) => has(x, 'bds-table'))
        )
          values = ['end'];
        else values = owners.flatMap((owner) => c.classes[owner]?.modifiers?.[k] || []);
        if (!values.length) {
          report(n, 'bds/modifier-owner', 'No matching owner for ' + k, k);
          continue;
        }
      }
      if (values && !values.includes(v))
        report(
          n,
          'bds/modifier-value',
          'Invalid value for ' + k,
          k,
          values.map((value) => value || 'attribute present').join(', '),
        );
    }
    if (has(n, 'bds-close')) {
      if (a.type !== 'button' || !a['aria-label']?.trim() || n.text?.trim() || n.children.length)
        report(n, 'bds/close');
    } else if (has(n, 'bds-button') || has(n, 'bds-icon-button') || has(n, 'bds-link')) {
      if (
        (n.tag === 'a' && !a.href?.trim()) ||
        (n.tag === 'button' && !['button', 'submit', 'reset'].includes(a.type)) ||
        (n.tag === 'input' && !['submit', 'button', 'reset'].includes(a.type)) ||
        (n.tag !== 'input' && !content(n) && !named(n))
      )
        report(n, 'bds/action');
    }
    if (has(n, 'bds-switch')) {
      const fields = descendants(n, (x) => x.tag === 'input');
      if (
        fields.length !== 1 ||
        fields[0].attrs.type !== 'checkbox' ||
        fields[0].attrs.role !== 'switch' ||
        !n.children.some((x) => has(x, 'bds-switch-track') && x.attrs['aria-hidden'] === 'true')
      )
        report(n, 'bds/switch');
    }
    for (const ext of c.extensions ?? [])
      if (has(n, ext.class)) {
        if (
          ext.requiredClasses?.some((cls) => !has(n, cls)) ||
          ext.requiredAttributes?.some((attr) => !Object.hasOwn(a, attr))
        )
          report(n, 'bds/extension');
      }
  }
}

export function checkNodes({
  nodes,
  file = '',
  checks,
  contract,
  live = false,
  scope = 'document',
  enhancement = 'auto',
}) {
  const ctx = context({ nodes, file, checks, contract, live, scope, enhancement });
  if (checks.includes('html')) checkHTML(ctx);
  if (checks.includes('components')) checkComponents(ctx);
  if (checks.includes('composition')) checkComposition(ctx);
  return ctx.findings;
}
