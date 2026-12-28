export const documents = [
  {
    slug: 'principles',
    title: 'A web worth keeping.',
    eyebrow: '01 / Principles',
    summary:
      'A few convictions about building things that last. Start with people, trust the platform, and leave the door open.',
    sections: [
      ['the-open-web', 'The open web'],
      ['less-but-better', 'Less, but better'],
      ['readable-by-default', 'Readable by default'],
      ['make-room', 'Make room'],
      ['a-useful-checklist', 'A useful checklist'],
    ],
    body: `<p class="bds-label">The Fieldnotes handbook / Edition 01</p>
<p>Good interfaces give people room to think. They tell you where you are, what matters, and what you can do next. They do not demand that you learn an entirely new language just to read a document.</p>
<h2 id="the-open-web">The open web.</h2><p>A document should have an address. A link should take you somewhere. You should be able to use the back button, open another tab, and share a particular section with a friend.</p><p>These are small promises with a large effect. They make software feel predictable. They let people bring their own tools, settings, and ways of working.</p><blockquote>The best technology leaves space for the person using it.</blockquote>
<h2 id="less-but-better">Less, but better.</h2><p>Start with a heading, a paragraph, and a useful link. Add complexity when it solves an observed problem. A clear document is often more helpful than a clever interface.</p><ul><li>Use native controls before making new ones.</li><li>Make the most important information visible.</li><li>Prefer a familiar convention to a novel interaction.</li><li>Let the browser do the work it already knows how to do.</li></ul><aside class="bds-inset"><div class="bds-stack" data-space="sm"><h3>A note on restraint</h3><p class="bds-copy-small">Simplicity is a design decision. It takes care to decide what belongs, and what can wait.</p></div></aside>
<h2 id="readable-by-default">Readable by default.</h2><p>Type is the interface. Generous Georgia text, strong sans-serif headings, and a line length that respects the reader are the starting point here.</p><p>The default body is <code>1.5rem</code>. It follows the reader’s chosen browser size. That is 24 CSS pixels with a typical 16px default, but the ratio matters more than the number.</p><div class="bds-table-region" role="region" aria-label="Type roles" tabindex="0"><table class="bds-table"><caption>Three voices, one system</caption><thead><tr><th scope="col">Role</th><th scope="col">Typeface</th><th scope="col">Purpose</th></tr></thead><tbody><tr><td>Reading</td><td>Georgia</td><td>Ideas and explanations</td></tr><tr><td>Interface</td><td>Helvetica / Arial</td><td>Actions and wayfinding</td></tr><tr><td>Metadata</td><td>Courier</td><td>Context and small facts</td></tr></tbody></table></div>
<figure class="bds-media" data-size="medium" data-align="center"><img src="../../media/landscape.svg" width="800" height="600" alt="Layered mountains beneath a blue sun"><figcaption>A little perspective. Give useful ideas room to breathe.</figcaption></figure><h2 id="make-room">Make room.</h2><p>Whitespace is useful structure. It separates a decision from its explanation and one group of controls from the next. A page can contain a great deal without feeling crowded.</p><p>Layouts should follow their content. When there is space, a sidebar can sit beside an article. When there is less, the same navigation can flow above it. Nothing needs to disappear.</p><details class="bds-disclosure"><summary>Does generous spacing mean less information?</summary><div class="bds-disclosure-body">No. It means creating clear groups, using hierarchy, and choosing a comfortable reading order. Different content roles can have different sizes while preserving a consistent rhythm.</div></details>
<h2 id="a-useful-checklist">A useful checklist.</h2><ol><li>Can someone understand the page without instructions?</li><li>Do links and controls say what they do?</li><li>Can the keyboard reach every action?</li><li>Does the content still work on a narrow screen?</li><li>Have we left enough room to read?</li></ol><p>Begin there. Build only as much interface as the task needs.</p>`,
  },
  {
    slug: 'accessible-interfaces',
    title: 'Access is the starting point.',
    eyebrow: '02 / Accessible interfaces',
    summary:
      'Make the useful path available to everyone. Semantics, clear language, and visible focus take us a long way.',
    sections: [
      ['meaning-first', 'Meaning first'],
      ['keyboard', 'Follow the keyboard'],
      ['forms', 'Asking good questions'],
      ['colour', 'Beyond colour'],
    ],
    body: `<p>Accessibility is part of how an interface works. It shapes the markup, the language, and every transition between states.</p><h2 id="meaning-first">Meaning first.</h2><p>Use a button for an action and a link for a destination. Give each navigation landmark a distinct name. Build headings in a logical sequence, independent of how large they look.</p><pre role="group" tabindex="0" aria-label="Code example"><code>&lt;nav aria-label="Documents"&gt;
  &lt;a href="principles.html"&gt;Principles&lt;/a&gt;
&lt;/nav&gt;</code></pre><p>Native elements already bring keyboard behaviour and accessible meaning. Keep those advantages intact.</p><h2 id="keyboard">Follow the keyboard.</h2><p>Tab through every page. Focus should be visible and the order should make sense. A modal should keep focus inside itself, close with Escape, and return focus to its invoker.</p><div class="bds-callout"><p class="bds-copy-small">Never remove an outline without providing a clearly visible replacement. Check it against both paper and inverse surfaces.</p></div><h2 id="forms">Asking good questions.</h2><p>Labels should be visible and associated with their controls. Explain the required format before submission. Put errors beside the field and summarize them when the form is long.</p><ul><li>Use appropriate input types and autocomplete values.</li><li>Do not use a placeholder as a label.</li><li>Group related choices with a fieldset and legend.</li><li>Keep labels clickable for checkboxes and radios.</li></ul><details class="bds-disclosure"><summary>When should we use an ARIA role?</summary><div class="bds-disclosure-body">When native HTML cannot express the necessary meaning. Start with native elements; a role does not add the keyboard behaviour of the element it describes.</div></details><h2 id="colour">Beyond colour.</h2><p>Pair status colours with words. A red dot alone is ambiguous; a label reading “Overdue” is clear. Charts need data descriptions so their meaning survives without colour or vision.</p><blockquote>Design for the person, not for an imagined average.</blockquote>`,
  },
  {
    slug: 'design-tokens',
    title: 'Decisions with names.',
    eyebrow: '03 / Design tokens',
    summary:
      'A shared vocabulary for colour, type, space, and layers. Change a decision once; carry it everywhere.',
    sections: [
      ['three-levels', 'Three levels'],
      ['units', 'Choose the right unit'],
      ['layout', 'Compose a layout'],
      ['layers', 'A place for everything'],
    ],
    body: `<p>A design token is a named decision. It connects an idea—such as muted text or a panel’s padding—to a value we can use consistently.</p><h2 id="three-levels">Three levels.</h2><p>Reference tokens hold palette and scale values. Semantic tokens say what they are for. Component tokens expose the few decisions a component needs to make public.</p><pre role="group" tabindex="0" aria-label="Code example"><code>--bds-ref-blue-500: #3050ff;
--bds-color-accent: var(--bds-ref-blue-500);
--bds-nav-selected-border: var(--bds-color-accent);</code></pre><h2 id="units">Choose the right unit.</h2><p>Use rem for type and shared spacing; em for details that should follow a control’s own text. Fine borders use CSS pixels. Reading measures use ch, and flexible tracks use fr.</p><div class="bds-callout"><p class="bds-copy-small">A CSS pixel still scales with browser zoom. Rem additionally follows changes to the root font size. Neither unit makes a fixed-height, clipped control accessible by itself.</p></div><h2 id="layout">Compose a layout.</h2><p>Pages own outside gutters, panels own inside padding, and stacks and grids own the gaps between children. Components do not add mysterious outside margins.</p><pre role="group" tabindex="0" aria-label="Code example"><code>&lt;div class="bds-page"&gt;
  &lt;div class="bds-stack" data-space="section"&gt;
    &lt;h1&gt;A little perspective.&lt;/h1&gt;
    &lt;div class="bds-grid"&gt;…&lt;/div&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre><h2 id="layers">A place for everything.</h2><p>Stacking order and visual elevation are different decisions. A flat navigation bar can sit above a raised card. A dialog uses the browser’s top layer.</p><details class="bds-disclosure"><summary>Why can a large z-index still lose?</summary><div class="bds-disclosure-body">Children are ordered inside their own stacking context. A child cannot escape an ancestor below another context. Use a shared layer group or a native dialog/popover for overlays.</div></details><p><a href="../../catalog/#layers">Explore the layer demonstration →</a></p>`,
  },
];
