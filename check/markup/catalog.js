// Rule descriptions double as CLI guidance. Findings never include the source
// line, input values, application copy or a URL read from the inspected page.
const html = {
  'html/syntax': ['Valid HTML syntax.', 'Correct the malformed tag or attribute.'],
  'html/document': [
    'A document has one HTML5 doctype, a language and one non-empty title.',
    'Declare the document language and use one meaningful title inside the head.',
  ],
  'html/viewport': [
    'Responsive viewport metadata.',
    'Set the viewport width to device-width in a viewport meta element.',
  ],
  'html/duplicate-id': [
    'A non-empty, unique ID without ASCII whitespace.',
    'Rename the ID and update every reference.',
  ],
  'html/attribute': [
    'One occurrence of each attribute per element.',
    'Combine duplicate attributes into one.',
  ],
  'html/nesting': [
    'Valid parent, child and interactive element relationships.',
    'Move the element into an allowed parent; separate interactive controls.',
  ],
  'html/reference': [
    'A valid target ID in this document.',
    'Use the unique target ID without a hash; update references when copying an example.',
  ],
  'html/command': [
    'A native command with a matching invoker and target type.',
    'Pair commandfor with command and a suitable target, or use popovertarget with a popover.',
  ],
  'html/label': [
    'An accessible name for each control.',
    'Use a label tied to the control or an appropriate accessible name.',
  ],
  'html/aria-name': [
    'Nameable semantics and a meaningful accessible name.',
    'Name a semantic element or a suitable group instead of a generic container.',
  ],
  'html/image-alt': [
    'Text alternatives for images.',
    'Supply useful alt text, or an empty alt for a decorative image.',
  ],
  'html/heading': ['A non-empty heading.', 'Supply a heading that describes the section.'],
  'html/password': [
    'A password field declares its autofill purpose.',
    'Use current-password or new-password as appropriate.',
  ],
};
const components = {
  'bds/legacy-tag': [
    'Native HTML with BDS classes.',
    'Replace the custom BDS tag with a semantic element using the appropriate class.',
  ],
  'bds/unknown-class': [
    'A class from the installed release.',
    'Check spelling and the component inventory; use your own prefix for app classes.',
  ],
  'bds/element': [
    'The correct element for the class.',
    'Use a supported semantic element as illustrated in the reference.',
  ],
  'bds/modifier-owner': [
    'The modifier belongs to one of the BDS classes on this element.',
    'Move it to its owning class, or namespace an application-only attribute.',
  ],
  'bds/modifier-value': [
    'A supported modifier value.',
    'Choose a value supported by this class in the installed version.',
  ],
  'bds/hook': [
    'A recognised controller hook on a supported element.',
    'Use the hook with its documented owner, and keep application data outside data-bds-*.',
  ],
  'bds/generated': [
    'Only the BDS controller supplies generated state.',
    'Remove runtime-only markup and let the matching BDS module initialise it.',
  ],
  'bds/action': [
    'A named button with an explicit type, or a real destination link.',
    'Use type="button" for commands or an anchor with href for navigation.',
  ],
  'bds/close': [
    'An empty, labelled BDS close button.',
    'Use type="button", a contextual aria-label and shared close wiring; remove any glyph.',
  ],
  'bds/switch': [
    'A labelled native checkbox with switch semantics.',
    'Use one checkbox with role="switch" and a decorative track.',
  ],
  'bds/extension': [
    'The local extension meets its declared additive contract.',
    'Review the application extension’s required classes and attributes.',
  ],
};
const composition = {
  'bds/children': [
    'The required direct children in the documented quantities.',
    'Check the composition and remove accidental extra wrappers or duplicate parts.',
  ],
  'bds/enhancement': [
    'The declared BDS controller is available.',
    'Load the matching bds.js module or supply explicit integration evidence for your bundle.',
  ],
  'bds/shell-nesting': [
    'One non-nested application layout.',
    'Use a single sidebar shell or a workspace, not nested shells.',
  ],
  'bds/shell-controls': [
    'One named sidebar, a reachable toggle outside it and a Close action within it.',
    'Place the opening icon in the main area and the Close button in the sidebar heading.',
  ],
  'bds/pane-order': [
    'An optional rail, optional start pane, one main pane and optional end pane, in that order.',
    'Restore workspace child order and give only side panes a data-side.',
  ],
  'bds/pane-controls': [
    'Each named side pane has a matching external toggle and internal Close.',
    'Match data-bds-pane-toggle to the pane ID. Put a named Close in the pane header.',
  ],
  'bds/rail-target': [
    'Each category selects a distinct link group in the start pane scroller.',
    'Point aria-controls to the group ID. Use an ordinary link with no controller for a direct route.',
  ],
  'bds/rail-state': [
    'Baseline lists are visible and selectors hidden; enhanced navigation selects one list.',
    'Leave every group in flow before enhancement. Do not override controller state.',
  ],
  'bds/tab-target': [
    'A one-to-one mapping between tab links and panels in the same widget.',
    'Match each fragment link with a unique local data-tab-panel ID.',
  ],
  'bds/tab-state': [
    'A native baseline with an enabled tab, or one selected tab and visible panel after enhancement.',
    'Keep panels visible in source; use at most one enabled initial selection.',
  ],
  'bds/selection': [
    'Only one enabled button selected in an exclusive group.',
    'Use named type="button" controls with exactly one pressed item.',
  ],
  'bds/accordion': [
    'Contiguous details sections with independent group names.',
    'Use direct details children and keep a shared name inside one accordion only.',
  ],
  'bds/navigation': [
    'Current destinations are unambiguous and initially reachable.',
    'Mark at most one destination per navigation scope, open its ancestors and keep links out of summary.',
  ],
  'bds/close-target': [
    'The Close control dismisses its own overlay.',
    'Use the enclosing dialog ID with close or popover ID with hide.',
  ],
};
export const markupRules = Object.fromEntries(
  Object.entries({ html, components, composition }).flatMap(([check, rules]) =>
    Object.entries(rules).map(([id, [expected, fix]]) => [id, { check, expected, fix }]),
  ),
);
