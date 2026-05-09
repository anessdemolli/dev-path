import type { Lesson } from './types'

export const cssLessons: Lesson[] = [
  {
    id: 'css-flexbox',
    slug: 'flexbox-mastery',
    title: 'Flexbox Mastery: Beyond the Basics',
    description: 'Master flexbox alignment, wrapping, and real-world layout patterns that senior developers use every day.',
    difficulty: 'intermediate',
    readingTime: 18,
    xp: 200,
    prerequisites: ['basic CSS box model'],
    tags: ['css', 'flexbox', 'layout', 'responsive'],
    keyTakeaways: [
      'Understanding main axis vs cross axis and how flex-direction changes them',
      'The difference between align-items, align-content, and align-self',
      'How flex-grow, flex-shrink, and flex-basis interact — the flex shorthand',
      'Building real navigation bars, card grids, and holy grail layouts with flexbox',
      'Using gap, order, and flex-wrap for responsive designs without media queries',
    ],
    sections: [
      {
        type: 'text',
        title: 'The Two Axes of Flexbox',
        content: 'Every flexbox layout has two axes: the **main axis** (set by `flex-direction`) and the **cross axis** (perpendicular to it). This distinction is crucial — it determines which properties do what.\n\nWhen `flex-direction: row` (default): main axis goes left→right, cross axis goes top→bottom.\nWhen `flex-direction: column`: main axis goes top→bottom, cross axis goes left→right.\n\n`justify-content` always aligns along the **main axis**. `align-items` always aligns along the **cross axis**.',
      },
      {
        type: 'code',
        title: 'Axis Alignment Cheatsheet',
        lang: 'css',
        filename: 'flexbox-axes.css',
        code: `.container {
  display: flex;
  flex-direction: row; /* default — main axis is horizontal */

  /* Main axis (horizontal here) */
  justify-content: flex-start;   /* pack to start */
  justify-content: flex-end;     /* pack to end */
  justify-content: center;       /* center */
  justify-content: space-between; /* gap between items */
  justify-content: space-around;  /* gap around items */
  justify-content: space-evenly;  /* equal gaps including edges */

  /* Cross axis (vertical here) */
  align-items: stretch;    /* default — fill container height */
  align-items: flex-start; /* align to top */
  align-items: flex-end;   /* align to bottom */
  align-items: center;     /* center vertically */
  align-items: baseline;   /* align text baselines */
}

/* Per-item cross-axis override */
.special-item {
  align-self: flex-end; /* this item sits at bottom, others normal */
}`,
      },
      {
        type: 'text',
        title: 'The flex Shorthand: grow, shrink, basis',
        content: 'The `flex` property is shorthand for three properties that most developers misunderstand:\n\n**`flex-grow`** — how much extra space an item takes relative to siblings. `flex-grow: 2` means "take twice as much free space as siblings with flex-grow: 1".\n\n**`flex-shrink`** — how much an item shrinks when the container is too small. `flex-shrink: 0` prevents shrinking entirely.\n\n**`flex-basis`** — the ideal starting size before growing/shrinking. `auto` means "use the item\'s width/height". Setting `0` makes flex-grow distribute all space evenly.',
      },
      {
        type: 'code',
        title: 'flex Shorthand Patterns',
        lang: 'css',
        filename: 'flex-shorthand.css',
        code: `/* flex: grow shrink basis */

.flex-1 {
  flex: 1;          /* same as: flex: 1 1 0% — equal sizing */
}

.flex-auto {
  flex: auto;       /* same as: flex: 1 1 auto — grows from content size */
}

.flex-none {
  flex: none;       /* same as: flex: 0 0 auto — fixed size, no flex */
}

/* Practical sidebar + main layout */
.layout {
  display: flex;
}

.sidebar {
  flex: 0 0 260px; /* don't grow, don't shrink, stay at 260px */
}

.main {
  flex: 1;         /* take all remaining space */
  min-width: 0;    /* CRITICAL: allows content to shrink below its natural size */
}

/* Equal-width columns that fill available space */
.columns > * {
  flex: 1 1 0;     /* all columns share space equally from 0 baseline */
}

/* Auto-sizing columns based on content, but share extra space */
.auto-cols > * {
  flex: 1 1 auto;  /* grow equally but start from content width */
}`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The min-width: 0 Gotcha',
        content: 'Flex items have `min-width: auto` by default, which means they won\'t shrink below their content size. This causes overflow bugs with long text or nested flexbox.\n\nAlways add `min-width: 0` to flex children that contain text or nested flex containers. This is one of the most common flexbox bugs in production.',
      },
      {
        type: 'text',
        title: 'flex-wrap and align-content',
        content: '`flex-wrap: wrap` allows items to wrap to the next line. When wrapping happens, you now have **multiple flex lines**, and `align-content` controls how those lines are distributed along the cross axis.\n\nThink of it this way:\n- `align-items` → aligns items within a single line\n- `align-content` → aligns the lines themselves (only applies when wrapping)',
      },
      {
        type: 'code',
        title: 'Responsive Card Grid with Flexbox',
        lang: 'css',
        filename: 'card-grid.css',
        code: `.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;        /* gap works on flex containers too! */
  align-content: flex-start; /* pack rows to top, no stretch */
}

.card {
  flex: 1 1 280px;    /* grow, shrink, but never smaller than 280px */
  /* This creates a responsive grid WITHOUT media queries:
     - 1 column when container < ~580px
     - 2 columns when ~580px–~870px
     - 3 columns when ~870px+
  */
}

/* Center a single orphaned last card */
.card-grid:has(.card:last-child:nth-child(odd)) .card:last-child {
  flex-grow: 0;
  flex-basis: calc(50% - 0.75rem);
}`,
      },
      {
        type: 'code',
        title: 'Classic Navigation Bar',
        lang: 'css',
        filename: 'navbar.css',
        code: `.navbar {
  display: flex;
  align-items: center;
  padding: 0 1.5rem;
  height: 60px;
  gap: 1rem;
}

.navbar__logo {
  flex: none;           /* don't shrink logo */
  margin-right: auto;   /* push everything else to the right */
}

.navbar__links {
  display: flex;
  gap: 0.5rem;
  list-style: none;
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: none;
}

/* Alternative: use a spacer element */
.navbar__spacer {
  flex: 1; /* eat up all available space */
}`,
      },
      {
        type: 'code',
        title: 'Holy Grail Layout',
        lang: 'css',
        filename: 'holy-grail.css',
        code: `/* Classic: header, footer, and 3-column body */

body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header, footer {
  flex: none; /* stay at their natural height */
}

.body {
  display: flex;
  flex: 1;       /* fill remaining vertical space */
  min-height: 0; /* allow shrinking */
}

.left-sidebar {
  flex: 0 0 200px;
  order: -1;     /* visually first, regardless of DOM order */
}

.main-content {
  flex: 1;
  min-width: 0;
}

.right-sidebar {
  flex: 0 0 160px;
}

/* Make sidebars collapse on mobile */
@media (max-width: 768px) {
  .body {
    flex-direction: column;
  }
  .left-sidebar,
  .right-sidebar {
    flex: none;
    width: 100%;
  }
}`,
      },
      {
        type: 'text',
        title: 'Order and Visual Reordering',
        content: 'The `order` property lets you rearrange flex items visually without changing the DOM order. This is powerful for responsive layouts where you might want a sidebar to appear after content on mobile but before it on desktop.\n\nDefault `order` is 0 for all items. Items with lower `order` appear first. Negative values work too.\n\n**Important:** `order` is purely visual — screen readers and keyboard navigation still follow DOM order. Only use it for layout reordering, not for changing the logical sequence of content.',
      },
      {
        type: 'code',
        title: 'Sticky Footer with Flexbox',
        lang: 'css',
        filename: 'sticky-footer.css',
        code: `/* Push footer to bottom even with sparse content */
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  margin: 0;
}

main {
  flex: 1; /* this is all you need — main grows to fill space */
}

footer {
  /* footer stays at the bottom naturally */
}

/* Vertical centering inside a section */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;    /* center horizontally */
  justify-content: center; /* center vertically */
  min-height: 100vh;
}`,
      },
      {
        type: 'quiz',
        question: 'A flex container has `flex-direction: column`. Which property controls horizontal alignment of items?',
        choices: [
          'justify-content — it always controls horizontal alignment',
          'align-items — because flex-direction: column makes the cross axis horizontal',
          'align-content — it handles multi-line alignment',
          'Both justify-content and align-items share the responsibility',
        ],
        answer: 1,
        hint: 'Remember: justify-content is always main axis, align-items is always cross axis. When direction is column, the axes swap.',
      },
      {
        type: 'exercise',
        title: 'Build a Responsive Pricing Card Row',
        task: `Create a flex container that holds 3 pricing cards. Requirements:
1. Cards should be equal width and fill the row
2. Cards should wrap and stack on screens narrower than 600px
3. The "recommended" card should be visually larger (use align-self: stretch on the container and make the card slightly taller with padding)
4. Add a gap between cards
5. The entire row should be horizontally centered on the page`,
        hint: 'Use flex: 1 1 200px on cards for responsive wrapping. Use align-items: flex-start on the container, then align-self: stretch on the middle card, combined with extra padding to make it appear taller.',
      },
    ],
  },
  {
    id: 'css-grid',
    slug: 'css-grid-deep-dive',
    title: 'CSS Grid: Real Layouts, Real Techniques',
    description: 'Go beyond basic grid syntax. Learn named areas, auto-placement algorithms, subgrid, and how to combine grid with flexbox for production layouts.',
    difficulty: 'intermediate',
    readingTime: 22,
    xp: 225,
    prerequisites: ['flexbox-mastery'],
    tags: ['css', 'grid', 'layout', 'responsive', 'subgrid'],
    keyTakeaways: [
      'grid-template-columns with repeat(), minmax(), and auto-fill vs auto-fit',
      'Named grid areas for readable, self-documenting layouts',
      'The auto-placement algorithm: dense packing and spanning',
      'Subgrid for aligning content across nested grid items',
      'When to use grid vs flexbox — they complement, not compete',
    ],
    sections: [
      {
        type: 'text',
        title: 'Grid Fundamentals: Tracks and Lines',
        content: 'CSS Grid creates a two-dimensional layout system with **rows** and **columns**. Grid lines are numbered from 1, and you place items by specifying which lines they start and end on.\n\nThe key difference from flexbox: grid is **container-first**. You define the structure on the parent, then items flow into it. Flexbox is **content-first** — items determine their own sizes and the container responds.',
      },
      {
        type: 'code',
        title: 'repeat(), minmax(), and fr Units',
        lang: 'css',
        filename: 'grid-tracks.css',
        code: `.grid {
  display: grid;

  /* fr = fraction of available space */
  grid-template-columns: 1fr 2fr 1fr; /* 25% | 50% | 25% */

  /* repeat(count, size) */
  grid-template-columns: repeat(4, 1fr); /* 4 equal columns */

  /* minmax(min, max) — responsive without media queries */
  grid-template-columns: repeat(3, minmax(200px, 1fr));
  /* each column: at least 200px, but share extra space equally */

  /* auto-fill: create as many columns as fit */
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  /* responsive grid: fills with columns, leaves empty slots */

  /* auto-fit: like auto-fill, but collapses empty tracks */
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  /* best for card grids — items expand to fill the row */

  gap: 1.5rem; /* shorthand for row-gap and column-gap */
}

/* Explicit rows */
.grid {
  grid-template-rows: auto 1fr auto; /* header, content, footer */
}`,
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'auto-fill vs auto-fit',
        content: 'With `auto-fill`: if you have 2 items in a 4-column grid, 2 empty columns remain. Items stay at their min size.\n\nWith `auto-fit`: empty columns collapse to 0, and the 2 items expand to fill the full width.\n\nUse `auto-fill` when you want consistent column sizing (tables, calendars). Use `auto-fit` for card grids where you want items to expand.',
      },
      {
        type: 'code',
        title: 'Named Grid Areas',
        lang: 'css',
        filename: 'grid-areas.css',
        code: `.page {
  display: grid;
  grid-template-columns: 240px 1fr 180px;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header  header"
    "sidebar main    aside"
    "footer  footer  footer";
  min-height: 100vh;
  gap: 0; /* or add gaps as needed */
}

/* Assign children to named areas */
header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
main    { grid-area: main; }
aside   { grid-area: aside; }
footer  { grid-area: footer; }

/* Use a period for empty cells */
.dashboard {
  grid-template-areas:
    "header header header"
    "nav    main   ."
    "nav    main   .";
}

/* Responsive: single column on mobile */
@media (max-width: 768px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "main"
      "sidebar"
      "aside"
      "footer";
  }
}`,
      },
      {
        type: 'code',
        title: 'Explicit Placement and Spanning',
        lang: 'css',
        filename: 'grid-placement.css',
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(4, 120px);
}

/* Place with line numbers */
.hero {
  grid-column: 1 / 5; /* columns 1 to 5 (spans 4) */
  grid-row: 1 / 3;    /* rows 1 to 3 (spans 2) */
}

/* Shorthand: start / span count */
.featured {
  grid-column: 2 / span 3; /* start at col 2, span 3 columns */
  grid-row: span 2;         /* auto-placed row, span 2 rows */
}

/* Use named lines (defined in grid-template) */
.sidebar {
  grid-column: sidebar-start / sidebar-end;
}

/* Fill gaps with dense packing */
.masonry-like {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-flow: dense; /* backfill empty spaces */
}

.tall-item {
  grid-row: span 2;
}

.wide-item {
  grid-column: span 2;
}`,
      },
      {
        type: 'text',
        title: 'Subgrid: Aligning Across Nested Items',
        content: 'Subgrid solves one of the most frustrating grid problems: you have a row of cards, each with a title and content, but the titles are different lengths — so the content doesn\'t align across cards.\n\nWith `subgrid`, a grid item can adopt its parent\'s grid tracks as its own, allowing children of grid items to align with the parent grid.',
      },
      {
        type: 'code',
        title: 'Subgrid for Card Alignment',
        lang: 'css',
        filename: 'subgrid.css',
        code: `/* WITHOUT subgrid — titles different heights break alignment */
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

/* WITH subgrid — card children snap to parent grid rows */
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto; /* rows grow naturally */
  gap: 1rem;
  /* Define 3 row tracks per card: image, title, body */
  grid-auto-rows: auto;
  align-items: start;
}

.card {
  display: grid;
  grid-row: span 3; /* span 3 parent rows */
  grid-template-rows: subgrid; /* adopt parent's row tracks */
  gap: 0.5rem;
}

.card__image { /* row 1 */ }
.card__title { /* row 2 — always same height across all cards! */ }
.card__body  { /* row 3 */ }

/* Browser support: Chrome 117+, Firefox 71+, Safari 16+ */
@supports not (grid-template-rows: subgrid) {
  /* Fallback: use align-items: stretch and min-height */
  .card {
    display: flex;
    flex-direction: column;
  }
  .card__body {
    flex: 1;
  }
}`,
      },
      {
        type: 'code',
        title: 'Real-World Dashboard Layout',
        lang: 'css',
        filename: 'dashboard.css',
        code: `.dashboard {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-rows: 60px 1fr;
  height: 100vh;
}

.dashboard__topbar {
  grid-column: 1 / -1; /* span all columns */
  /* -1 means "last line" — no need to count columns */
}

.dashboard__sidebar {
  grid-row: 2;
  overflow-y: auto;
}

.dashboard__content {
  grid-row: 2;
  overflow-y: auto;

  /* Nested grid for widget area */
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  grid-auto-rows: minmax(160px, auto);
  gap: 1rem;
  padding: 1.5rem;
  align-content: start;
}

/* Wide widget spans 2 columns */
.widget--wide {
  grid-column: span 2;
}

/* Tall widget spans 2 rows */
.widget--tall {
  grid-row: span 2;
}`,
      },
      {
        type: 'code',
        title: 'Grid + Flexbox Together',
        lang: 'css',
        filename: 'grid-flex-combo.css',
        code: `/*
  Rule of thumb:
  - Grid: 2D layout, page structure, component slots
  - Flexbox: 1D layout, component internals, alignment
*/

/* Grid handles macro layout */
.page {
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 2rem;
}

/* Flexbox handles micro layout inside grid items */
.card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.card__footer {
  display: flex;
  gap: 0.5rem;
  margin-top: auto; /* push to bottom */
}`,
      },
      {
        type: 'quiz',
        question: 'What is the difference between grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)) and using auto-fit instead of auto-fill?',
        choices: [
          'auto-fill creates more columns; auto-fit creates fewer — they affect how many columns are generated',
          'auto-fill keeps empty column tracks (items stay at minmax minimum); auto-fit collapses empty tracks so items can expand to fill the row',
          'auto-fill is for fixed sizes; auto-fit is for flexible sizes',
          'There is no practical difference — they are aliases',
        ],
        answer: 1,
        hint: 'Think about what happens when you have fewer items than columns can fit.',
      },
      {
        type: 'exercise',
        title: 'Magazine-Style Layout',
        task: `Build a CSS Grid layout that mimics a magazine front page:
1. A large hero article spanning the full width
2. Below: 3 equal columns
3. The first article in those columns spans 2 rows (it's taller with more content)
4. A "breaking news" banner that spans all 3 columns at the bottom
5. Make it responsive: stack to single column below 600px

Use grid-template-areas for the named layout, and experiment with grid-auto-flow: dense for the auto-placed items.`,
        hint: 'Define your grid on the container with named areas. Use grid-area on children. For the tall card, use grid-row: span 2. For responsive, redefine grid-template-areas in a media query.',
      },
    ],
  },
  {
    id: 'css-custom-properties',
    slug: 'custom-properties-and-theming',
    title: 'CSS Custom Properties & Design Tokens',
    description: 'Use CSS variables as a real design system — dynamic theming, component variants, responsive values, and animation with custom properties.',
    difficulty: 'intermediate',
    readingTime: 16,
    xp: 175,
    prerequisites: ['basic CSS'],
    tags: ['css', 'custom-properties', 'variables', 'theming', 'design-system'],
    keyTakeaways: [
      'Custom properties cascade and inherit — they behave like CSS values, not preprocessor variables',
      'Dynamic theming with data attributes and prefers-color-scheme',
      'Using @property to register typed custom properties with animation support',
      'Component variants with local custom property overrides',
      'CSS custom properties as design tokens for a consistent design system',
    ],
    sections: [
      {
        type: 'text',
        title: 'Custom Properties vs Preprocessor Variables',
        content: 'CSS custom properties (CSS variables) are fundamentally different from Sass/Less variables. Sass variables are compiled away at build time — they\'re just text substitution. CSS custom properties **exist at runtime** in the browser.\n\nThis means they:\n- **Cascade and inherit** like any other CSS value\n- Can be **changed dynamically** with JavaScript\n- Can be **overridden in nested scopes** (like local variables in functions)\n- Participate in **media queries and animations** (with @property)\n- Can reference **other custom properties**',
      },
      {
        type: 'code',
        title: 'Basics and Scope',
        lang: 'css',
        filename: 'custom-props-basics.css',
        code: `/* Define on :root for global scope */
:root {
  --color-primary: #58a6ff;
  --color-text: #e6edf3;
  --space-md: 1rem;
  --radius: 8px;
  --transition: 200ms ease;
}

/* Use with var() and optional fallback */
.button {
  background: var(--color-primary);
  color: var(--color-text, white); /* fallback if undefined */
  padding: var(--space-md);
  border-radius: var(--radius);
  transition: all var(--transition);
}

/* Override in nested scope — this is the power! */
.dark-section {
  --color-text: #0d1117;
  --color-primary: #1f6feb;
  /* All children inside .dark-section get these values */
}

/* Chained references */
:root {
  --hue: 220;
  --saturation: 100%;
  --color-base: hsl(var(--hue), var(--saturation), 50%);
  --color-light: hsl(var(--hue), var(--saturation), 75%);
  --color-dark: hsl(var(--hue), var(--saturation), 25%);
}`,
      },
      {
        type: 'code',
        title: 'Dark Mode Theming',
        lang: 'css',
        filename: 'dark-mode.css',
        code: `/* Strategy 1: prefers-color-scheme (automatic) */
:root {
  --bg: #ffffff;
  --text: #1a1a1a;
  --surface: #f5f5f5;
  --border: #e0e0e0;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0d1117;
    --text: #e6edf3;
    --surface: #161b22;
    --border: #30363d;
  }
}

/* Strategy 2: data attribute (user-controlled) */
:root[data-theme="light"] {
  --bg: #ffffff;
  --text: #1a1a1a;
}

:root[data-theme="dark"] {
  --bg: #0d1117;
  --text: #e6edf3;
}

/* Toggle with JavaScript */
/* document.documentElement.dataset.theme = 'dark' */

/* Strategy 3: class-based (framework friendly) */
.light { --bg: white; --text: black; }
.dark  { --bg: #111; --text: white; }

/* All components use variables — no theme-specific styles needed */
body {
  background: var(--bg);
  color: var(--text);
}`,
      },
      {
        type: 'code',
        title: 'Component Variants with Local Variables',
        lang: 'css',
        filename: 'component-variants.css',
        code: `/* Base component defines its own variable API */
.btn {
  /* Internal variables with defaults */
  --btn-bg: var(--color-primary, #58a6ff);
  --btn-color: white;
  --btn-border: transparent;
  --btn-padding: 0.5rem 1rem;
  --btn-radius: 6px;
  --btn-size: 0.875rem;

  /* Use internal vars for all styling */
  background: var(--btn-bg);
  color: var(--btn-color);
  border: 1px solid var(--btn-border);
  padding: var(--btn-padding);
  border-radius: var(--btn-radius);
  font-size: var(--btn-size);
}

/* Variants just override the API */
.btn--outline {
  --btn-bg: transparent;
  --btn-color: var(--color-primary);
  --btn-border: var(--color-primary);
}

.btn--danger {
  --btn-bg: #f85149;
}

.btn--large {
  --btn-padding: 0.75rem 1.5rem;
  --btn-size: 1rem;
}

.btn--small {
  --btn-padding: 0.25rem 0.625rem;
  --btn-size: 0.75rem;
}

/* Users can create custom variants without modifying the component */
.btn--brand {
  --btn-bg: #ff6b35;
  --btn-radius: 999px; /* pill shape */
}`,
      },
      {
        type: 'code',
        title: 'Responsive Values with Custom Properties',
        lang: 'css',
        filename: 'responsive-tokens.css',
        code: `/* Fluid typography using clamp() and custom properties */
:root {
  /* Fluid scale: min size at 320px, max at 1280px */
  --step-0: clamp(1rem, 0.34vw + 0.91rem, 1.19rem);
  --step-1: clamp(1.2rem, 0.7vw + 1.05rem, 1.58rem);
  --step-2: clamp(1.44rem, 1.19vw + 1.19rem, 2.11rem);
  --step-3: clamp(1.73rem, 1.89vw + 1.36rem, 2.81rem);

  /* Fluid spacing */
  --space-xs:  clamp(0.5rem, 1vw, 0.75rem);
  --space-sm:  clamp(0.75rem, 2vw, 1rem);
  --space-md:  clamp(1rem, 3vw, 1.5rem);
  --space-lg:  clamp(1.5rem, 5vw, 2.5rem);
  --space-xl:  clamp(2rem, 8vw, 4rem);
}

h1 { font-size: var(--step-3); }
h2 { font-size: var(--step-2); }
h3 { font-size: var(--step-1); }
p  { font-size: var(--step-0); }

.section {
  padding: var(--space-xl) var(--space-md);
}

/* No media queries needed for typography and spacing! */`,
      },
      {
        type: 'code',
        title: '@property: Typed and Animatable Variables',
        lang: 'css',
        filename: 'at-property.css',
        code: `/* Register a typed custom property */
@property --progress {
  syntax: '<number>';     /* Type: number, percentage, color, etc. */
  inherits: false;        /* Don't inherit from parent */
  initial-value: 0;       /* Required for non-inheriting properties */
}

/* Now it can be animated! */
.progress-ring {
  --progress: 0;
  background: conic-gradient(
    #58a6ff calc(var(--progress) * 1%),
    #21262d 0
  );
  transition: --progress 0.5s ease;
}

.progress-ring.loaded {
  --progress: 75;
}

/* Animate color — impossible without @property */
@property --hue {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.rainbow {
  --hue: 0deg;
  background: hsl(var(--hue), 80%, 60%);
  animation: rainbow 3s linear infinite;
}

@keyframes rainbow {
  to { --hue: 360deg; }
}`,
      },
      {
        type: 'code',
        title: 'Design Token System',
        lang: 'css',
        filename: 'design-tokens.css',
        code: `/* Layer 1: Primitive tokens (raw values) */
:root {
  /* Colors */
  --blue-50: #eff6ff;
  --blue-500: #3b82f6;
  --blue-900: #1e3a8a;

  --gray-50: #f9fafb;
  --gray-500: #6b7280;
  --gray-900: #111827;

  /* Sizes */
  --size-1: 0.25rem;
  --size-2: 0.5rem;
  --size-4: 1rem;
  --size-8: 2rem;
  --size-16: 4rem;
}

/* Layer 2: Semantic tokens (meaning-based) */
:root {
  --color-text-primary: var(--gray-900);
  --color-text-muted: var(--gray-500);
  --color-background: var(--gray-50);
  --color-accent: var(--blue-500);
  --color-accent-subtle: var(--blue-50);

  --space-component: var(--size-4);
  --space-section: var(--size-16);

  --radius-sm: var(--size-1);
  --radius-md: var(--size-2);
  --radius-lg: var(--size-4);
}

/* Dark mode: swap semantic tokens, not primitives */
@media (prefers-color-scheme: dark) {
  :root {
    --color-text-primary: var(--gray-50);
    --color-text-muted: var(--gray-500);
    --color-background: var(--gray-900);
    --color-accent: var(--blue-500); /* same accent, no change needed */
  }
}

/* Layer 3: Component tokens */
.card {
  --card-bg: var(--color-background);
  --card-border: var(--gray-500);
  --card-padding: var(--space-component);
}`,
      },
      {
        type: 'quiz',
        question: 'Why can\'t you normally animate a CSS custom property like `--color` with a transition, and how does `@property` solve this?',
        choices: [
          'You can\'t animate CSS variables at all — @property doesn\'t help',
          'Custom properties are just strings to the browser; it doesn\'t know how to interpolate between "red" and "blue". @property gives the browser type information so it can properly animate between values',
          '@property makes variables faster to parse, enabling animations',
          'Custom property animations only work in JavaScript — CSS cannot animate them',
        ],
        answer: 1,
        hint: 'Think about what the browser needs to know to interpolate between two values during an animation.',
      },
      {
        type: 'exercise',
        title: 'Build a Themeable Component Library',
        task: `Create a button component system using CSS custom properties:
1. Define primitive tokens (colors, sizes) on :root
2. Define semantic tokens (--color-interactive, --color-text, --space-component)
3. Build a .btn component that uses ONLY custom properties internally
4. Create 4 variants using only custom property overrides: primary, secondary, danger, ghost
5. Add a data-theme="dark" override that changes all semantic tokens without touching component CSS
6. Bonus: use @property to animate a gradient border on hover`,
        hint: 'Start with the token layers (primitive → semantic → component). The component CSS should have zero hardcoded color values — everything through variables.',
      },
    ],
  },
  {
    id: 'css-animations',
    slug: 'animations-and-transitions',
    title: 'CSS Animations: Performance & Craft',
    description: 'Build smooth, performant animations. Learn which properties to animate, how the browser rendering pipeline works, and advanced keyframe techniques.',
    difficulty: 'advanced',
    readingTime: 20,
    xp: 250,
    prerequisites: ['custom-properties-and-theming'],
    tags: ['css', 'animation', 'transitions', 'performance', 'keyframes'],
    keyTakeaways: [
      'Only animate transform and opacity for GPU-accelerated, jank-free animations',
      'Understanding the browser rendering pipeline: style → layout → paint → composite',
      'Cubic bezier curves and spring-like easing with linear()',
      'Staggered animations, scroll-driven animations, and view transitions',
      'Respecting prefers-reduced-motion for accessible animations',
    ],
    sections: [
      {
        type: 'text',
        title: 'The Browser Rendering Pipeline',
        content: 'To animate without jank, you need to understand how browsers render frames:\n\n1. **Style** — calculate which CSS rules apply to each element\n2. **Layout** — calculate size and position of every element\n3. **Paint** — fill in pixels for each element (shadows, colors, text)\n4. **Composite** — combine painted layers onto the screen\n\nEach step can trigger the ones after it. Animating `width` triggers layout → paint → composite. Animating `background-color` triggers paint → composite. Animating `transform` or `opacity` **only triggers composite** — these run on the GPU, completely bypassing layout and paint. This is why `transform` and `opacity` are the golden rules of performant animation.',
      },
      {
        type: 'code',
        title: 'CSS Layout Thrashing — Never Do This',
        lang: 'css',
        filename: 'avoid-layout.css',
        code: `/* ❌ NEVER animate these — they trigger layout recalculation */
.bad-animation {
  /* All of these cause layout thrash: */
  transition: width 0.3s;
  transition: height 0.3s;
  transition: margin 0.3s;
  transition: padding 0.3s;
  transition: top/left/right/bottom 0.3s; /* use transform instead */
  transition: font-size 0.3s;
}

/* ✅ ALWAYS prefer transform + opacity */
.good-animation {
  /* These only trigger compositing — smooth 60fps: */
  transition: transform 0.3s ease, opacity 0.3s ease;
}

/* Moving elements */
.move-bad  { transition: left 0.3s; }         /* ❌ triggers layout */
.move-good { transition: transform 0.3s; }     /* ✅ GPU composited */

/* Show/hide */
.show-bad  { transition: height 0.3s; }        /* ❌ triggers layout */
.show-good { transition: opacity 0.3s, transform 0.3s; } /* ✅ */

/* Scaling */
.scale-bad  { transition: width 0.3s, height 0.3s; } /* ❌ */
.scale-good { transition: transform 0.3s; }           /* ✅ use scale() */`,
      },
      {
        type: 'code',
        title: 'will-change and GPU Promotion',
        lang: 'css',
        filename: 'will-change.css',
        code: `/* will-change hints the browser to promote the element to its own layer */
.animated-element {
  will-change: transform, opacity;
  /* Browser creates a GPU layer in advance */
}

/* IMPORTANT: Only use on elements that WILL animate */
/* Using it everywhere wastes GPU memory */

/* Better pattern: add/remove via JavaScript */
/* element.style.willChange = 'transform' — before animation */
/* element.style.willChange = 'auto' — after animation completes */

/* Or use CSS class toggling */
.card {
  transition: transform 0.3s;
}

.card:hover {
  will-change: transform; /* applied only during hover */
  transform: translateY(-4px);
}

/* Create stacking context (sometimes needed for z-index + animations) */
.modal {
  position: fixed;
  /* Any of these create a stacking context: */
  transform: translateZ(0); /* classic GPU promotion hack */
  isolation: isolate;       /* modern alternative */
  will-change: transform;
}`,
      },
      {
        type: 'code',
        title: 'Easing Functions Deep Dive',
        lang: 'css',
        filename: 'easing.css',
        code: `/* Built-in easing keywords */
.element {
  transition: transform 0.3s ease;          /* slow-fast-slow */
  transition: transform 0.3s ease-in;       /* slow start */
  transition: transform 0.3s ease-out;      /* slow end */
  transition: transform 0.3s ease-in-out;   /* slow both ends */
  transition: transform 0.3s linear;        /* constant speed */
}

/* Custom cubic-bezier — the most powerful option */
/* cubic-bezier(x1, y1, x2, y2) — control point handles */
.spring-like {
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  /* y values can exceed 0-1 for overshoot/spring effect */
}

.sharp-in {
  transition: transform 0.4s cubic-bezier(0.55, 0, 1, 0.45);
}

/* steps() for frame-by-frame animation */
.sprite {
  animation: walk 0.8s steps(8, end) infinite;
  /* 8 frames, no interpolation between them */
}

/* linear() — CSS spring physics (modern) */
.spring {
  transition: transform 1s linear(
    0, 0.009, 0.035 2.1%, 0.141 4.4%,
    0.723 12.4%, 1.055 16.3%,
    1.183, 1.242, 1.271, 1.272,
    1.249 24.3%, 1.13 28.3%,
    1.064, 1.035, 1.01 38%,
    0.999 43.1%, 0.995 50%,
    1 64% 100%
  );
  /* Approximates spring physics in pure CSS! */
}`,
      },
      {
        type: 'code',
        title: 'Advanced Keyframe Techniques',
        lang: 'css',
        filename: 'keyframes.css',
        code: `/* Staggered animation with CSS custom property */
.card-list .card {
  animation: slide-in 0.4s ease-out backwards;
  animation-delay: calc(var(--index) * 60ms);
}

/* Set --index in HTML: <div class="card" style="--index: 0"> */

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Splitting a keyframe animation into phases */
@keyframes bounce-in {
  0%   { transform: scale(0.3); opacity: 0; }
  50%  { transform: scale(1.05); }
  70%  { transform: scale(0.95); }
  100% { transform: scale(1); opacity: 1; }
}

/* animation shorthand: name duration easing delay iterations direction fill-mode */
.element {
  animation: bounce-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0s 1 normal both;
}

/* fill-mode: backwards — applies from-state before animation starts */
/* fill-mode: forwards — applies to-state after animation ends */
/* fill-mode: both — both of the above */

/* Chaining animations */
.sequence {
  animation:
    fade-in 0.3s ease-out,
    slide-up 0.3s ease-out 0.3s; /* 0.3s delay = starts when fade-in ends */
}`,
      },
      {
        type: 'code',
        title: 'Scroll-Driven Animations (Modern CSS)',
        lang: 'css',
        filename: 'scroll-animations.css',
        code: `/* CSS-only scroll progress indicator */
@keyframes scroll-progress {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}

.progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: #58a6ff;
  transform-origin: left;

  animation: scroll-progress linear;
  animation-timeline: scroll(root block);
  /* Ties animation progress to scroll position */
}

/* Reveal elements on scroll */
@keyframes reveal {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

.reveal {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 30%;
  /* Plays as element enters the viewport */
}

/* Browser support: Chrome 115+, growing */
@supports not (animation-timeline: scroll()) {
  /* Fallback: IntersectionObserver in JavaScript */
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.5s, transform 0.5s;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }
}`,
      },
      {
        type: 'code',
        title: 'Accessible Animations',
        lang: 'css',
        filename: 'accessible-animations.css',
        code: `/* Always respect prefers-reduced-motion */

/* Option 1: Disable animations globally */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Option 2: More surgical — disable only specific animations */
@media (prefers-reduced-motion: reduce) {
  .hero__background { animation: none; }
  .particle        { display: none; }
  /* But keep essential state transitions */
  .btn             { transition: background-color 0.2s; }
}

/* Option 3: Design for reduced motion from the start */
.card {
  transition: box-shadow 0.3s; /* OK even for motion-sensitive users */
}

@media (prefers-reduced-motion: no-preference) {
  /* Only add movement when the user is comfortable with it */
  .card:hover {
    transform: translateY(-4px);
  }
}

/* The :not query — write for reduced motion as default */
@media (prefers-reduced-motion: no-preference) {
  .animated {
    animation: bounce 1s infinite;
  }
}`,
      },
      {
        type: 'quiz',
        question: 'You need to animate a card from its current position to a new position on click. Which approach has the best performance?',
        choices: [
          'Animate top and left with position: absolute',
          'Use jQuery to animate the margin values',
          'Animate transform: translate() since it only triggers compositing, not layout or paint',
          'Animate width and height since those are hardware accelerated',
        ],
        answer: 2,
        hint: 'Think about which step of the rendering pipeline each property triggers.',
      },
      {
        type: 'exercise',
        title: 'Build an Animated Notification System',
        task: `Create a notification/toast component with these animations:
1. Slide in from the right when added (transform: translateX)
2. A visible progress bar that depletes over 4 seconds (animation with scaleX)
3. Slide out to the right when dismissed or expired
4. Stagger multiple notifications so they don't all appear at once
5. Respect prefers-reduced-motion — use opacity-only transitions when reduced motion is preferred
6. Bonus: make the progress bar pause on hover using animation-play-state`,
        hint: 'Use animation-fill-mode: both for the slide-in. For the progress bar, use scaleX from 1 to 0 with transform-origin: left. The hover pause just needs animation-play-state: paused on .notification:hover .progress.',
      },
    ],
  },
]
