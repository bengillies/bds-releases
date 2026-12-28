// Source adapter only. The shared rules operate on data, never executing a page
// or loading project plugins/configuration. A browser adapter supplies the same shape.
import { parsers } from './html.js';
import { checkNodes } from './rules.js';

const selfClosing = new Set(
  'area base br col embed hr img input link meta param source track wbr'.split(' '),
);
const optionalEnd = new Set(
  'html head body li dt dd p rt rp optgroup option colgroup thead tbody tfoot tr td th'.split(' '),
);
const named = {
  amp: '&',
  apos: "'",
  quot: '"',
  lt: '<',
  gt: '>',
  nbsp: ' ',
  colon: ':',
  sol: '/',
  num: '#',
  Tab: '\t',
  NewLine: '\n',
};
function decode(value) {
  return (value ?? '').replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (entity, key) => {
    if (key[0] !== '#') return Object.hasOwn(named, key) ? named[key] : entity;
    const point = key[1]?.toLowerCase() === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1));
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : '\uFFFD';
  });
}
function position(node) {
  return { line: node.sourceSpan.start.line + 1, column: node.sourceSpan.start.col + 1 };
}

export function parseMarkup(html) {
  const root = parsers.html.parse(html, { parser: 'html' });
  const nodes = [];
  function visit(node, parent, foreign = false) {
    if (node.kind === 'docType') {
      nodes.push({
        tag: '!doctype',
        attrs: {},
        parent,
        text: node.value.toLowerCase().trim(),
        ...position(node),
      });
      return;
    }
    if (node.kind !== 'element') return;
    const tag = node.name.toLowerCase();
    const attrs = Object.create(null),
      positions = Object.create(null);
    const record = { tag, attrs, parent, positions, text: '', ...position(node) };
    for (const attr of node.attrs) {
      // Pandoc emits both lang and xml:lang. Preserve that distinction, and
      // keep xlink:href separate from href on inline SVG.
      const name = attr.rawName.toLowerCase();
      if (Object.hasOwn(attrs, name)) {
        record.duplicateAttribute = position(attr);
        continue;
      }
      attrs[name] = decode(attr.value);
      positions[name] = position(attr);
      if (name === 'style' && attr.valueSpan) {
        const { line, col, offset } = attr.valueSpan.start;
        record.stylePosition = {
          line: line + 1,
          column: col + 1 + Number(/['"]/.test(html[offset])),
        };
      }
    }
    const index = nodes.push(record) - 1;
    foreign ||= tag === 'svg' || tag === 'math';
    if (
      !foreign &&
      !selfClosing.has(tag) &&
      (node.isSelfClosing || (!optionalEnd.has(tag) && !node.endSourceSpan))
    )
      record.unclosed = true;
    // Templates contain a separate document fragment and may legitimately
    // repeat IDs in the host; validate the rendered instance in the live DOM.
    if (tag === 'template') return;
    for (const child of node.children ?? []) {
      if (child.kind === 'text') {
        if (tag === 'style') record.stylePosition ??= position(child);
        record.text += tag === 'style' || tag === 'script' ? child.value : decode(child.value);
      } else visit(child, index, foreign && tag !== 'foreignobject');
    }
    if (tag !== 'style' && tag !== 'script') record.text = record.text.trim();
  }
  for (const child of root.children) visit(child, -1);
  return nodes;
}

export async function checkMarkup({
  html,
  file = '',
  checks,
  contract,
  scope,
  enhancement,
  nodes,
}) {
  try {
    nodes ??= parseMarkup(html);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    return [
      {
        rule: 'html/syntax',
        check: checks.includes('html') ? 'html' : checks[0],
        message: 'HTML could not be parsed at this location.',
        expected: 'Valid HTML with matching tags and quoted attribute values.',
        fix: 'Correct the malformed tag or attribute and rerun the check.',
        file,
        line: error.loc?.start?.line ?? 1,
        column: error.loc?.start?.column ?? 1,
      },
    ];
  }
  return checkNodes({ nodes, file, checks, contract, scope, enhancement });
}
