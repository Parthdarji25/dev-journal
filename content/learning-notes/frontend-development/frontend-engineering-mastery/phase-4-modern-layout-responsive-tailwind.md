---
title: Phase 4 — Modern Layout, Responsive Design & Tailwind
description: ''
tags: []
updated: '2026-12-09'
---

**Goal:** build layouts that work on every screen size, and choose the right styling tool for the job.

> [!TIP]
> Type every example, then resize your browser (or use DevTools device mode, `Ctrl+Shift+M`) to see it respond. Finish with the [three projects](#projects).

## Concepts to master

| # | Topic | You are done when you can... |
|---|---|---|
| 1 | Flexbox | line items up, space them and centre them |
| 2 | CSS Grid | build a page or card layout with rows and columns |
| 3 | Flexbox vs Grid | pick the right one in seconds |
| 4 | Responsive design, mobile-first, media queries | make a page fit phone, tablet and laptop |
| 5 | Container queries | make a component respond to its own space |
| 6 | Variables, `clamp()`, `:has()`, nesting | use the modern CSS toolbox |
| 7 | Sass, CSS Modules, Tailwind | compare them and choose |
| 8 | Dark mode | support light and dark themes |

## Mastery prompt

```text
Teach me modern CSS layout and responsive design.
Cover: Flexbox in depth, CSS Grid in depth, when to use Flexbox vs
Grid, responsive design, mobile-first, media queries, container
queries, CSS variables, clamp() for fluid typography, :has(), native
CSS nesting, Sass basics, CSS Modules, Tailwind CSS (utility-first
thinking, configuration, responsive and dark-mode variants).
Compare plain CSS, CSS Modules, Sass and Tailwind with their
trade-offs.
Make me build: a fully responsive landing page, a dashboard layout
using Grid, and a responsive navbar with a mobile menu.
```

The rest of this page answers the prompt.

## 1. Flexbox in depth

**Analogy:** a shelf. You line things up in one direction and decide how to share the leftover space.

Flexbox lays out items in **one dimension**: a row or a column.

![Flexbox main axis and cross axis](assets/layout-flex-axes.svg "640x305")

```css
.row {
  display: flex;
  gap: 16px;                    /* space between items */
  justify-content: space-between; /* main axis */
  align-items: center;            /* cross axis */
}
```

### Container properties

| Property | What it does | Common values |
|---|---|---|
| `flex-direction` | picks the main axis | `row`, `column`, `row-reverse` |
| `justify-content` | spaces items along the main axis | `flex-start`, `center`, `space-between`, `space-around`, `space-evenly` |
| `align-items` | aligns items on the cross axis | `stretch` (default), `center`, `flex-start`, `baseline` |
| `flex-wrap` | lets items drop to a new line | `nowrap` (default), `wrap` |
| `gap` | space between items | `16px`, `1rem` |
| `align-content` | spaces wrapped lines | same values as `justify-content` |

### Item properties: `flex: grow shrink basis`

```css
.item { flex: 1 1 200px; }
```

| Part | Meaning |
|---|---|
| `flex-grow` | how much of the spare space this item takes |
| `flex-shrink` | how much it gives up when space is short |
| `flex-basis` | its starting size before growing or shrinking |

Useful shortcuts: `flex: 1` (share space equally), `flex: none` (never resize), `align-self` (override one item's alignment) and `order`.

### Recipes you will use daily

```css
/* Centre anything */
.center { display: flex; justify-content: center; align-items: center; }

/* Logo on the left, links on the right */
.nav { display: flex; align-items: center; justify-content: space-between; }

/* Sticky footer: the main area takes all spare height */
body { min-height: 100dvh; display: flex; flex-direction: column; }
main { flex: 1; }

/* Cards that wrap and share a row */
.cards { display: flex; flex-wrap: wrap; gap: 16px; }
.cards > * { flex: 1 1 260px; }
```

> [!NOTE]
> A flex item will not shrink below its content width. If long text or an image overflows, add `min-width: 0` to the item.

## 2. CSS Grid in depth

**Analogy:** a spreadsheet. You define rows and columns, then place content into the cells.

Grid lays out items in **two dimensions** at once.

![A three-column grid using fr units](assets/layout-grid-anatomy.svg "640x310")

```css
.grid {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 16px;
}
```

### The pieces

| Term or property | Meaning |
|---|---|
| `fr` | a share of the free space (`2fr` is twice `1fr`) |
| `repeat(3, 1fr)` | three equal columns |
| `minmax(200px, 1fr)` | at least 200px, at most an equal share |
| `auto-fit` / `auto-fill` | create as many columns as fit |
| `grid-template-rows` | sizes of the rows |
| `grid-column: 1 / 3` | an item spans from line 1 to line 3 |
| `grid-column: span 2` | an item spans two columns |
| `place-items: center` | centres items in their cells |
| `grid-auto-flow` | how automatic items fill the grid |

### The most useful line of Grid

A card grid that needs no media queries:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
```

Cards are at least 240px wide, and the number of columns adjusts by itself: one on a phone, up to four on a wide screen.

### Named areas: draw your layout

```css
.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
  min-height: 100dvh;
}
header  { grid-area: header; }
aside   { grid-area: sidebar; }
main    { grid-area: main; }
footer  { grid-area: footer; }
```

```text
 +---------------------------+
 |          header           |
 +----------+----------------+
 | sidebar  |      main      |
 |          |                |
 +----------+----------------+
 |          footer           |
 +---------------------------+
```

### Subgrid

`grid-template-columns: subgrid` lets a nested grid reuse its parent's tracks, so items inside different cards line up with each other. It is supported in all modern browsers.

## 3. Flexbox or Grid?

| Question | Use |
|---|---|
| One row or one column of things? | Flexbox |
| Rows **and** columns together? | Grid |
| Should the content decide the size? | Flexbox |
| Should the layout decide the size? | Grid |
| Navbar, button group, toolbar, centring? | Flexbox |
| Page layout, dashboard, card gallery? | Grid |

> [!TIP]
> They work together. A common pattern is Grid for the page and cards, and Flexbox inside each card or navbar.

## 4. Responsive design and mobile-first

**Responsive** means one page that adapts to any screen. It needs three things:

1. **The viewport tag** in `<head>`, or phones pretend to be wide:

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

2. **Flexible sizes**: `%`, `fr`, `rem`, `max-width` instead of fixed pixels.
3. **Media queries** that change the layout at certain widths.

### Mobile-first

Write the **phone layout first**, then add rules for bigger screens with `min-width`.

![Mobile-first layout growing from one to three columns](assets/layout-mobile-first.svg "640x285")

```css
/* Base: phones */
.cards { display: grid; gap: 16px; grid-template-columns: 1fr; }

/* 640px and wider */
@media (min-width: 640px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}

/* 1024px and wider */
@media (min-width: 1024px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}
```

Why mobile-first: phones load the simple styles only, and your base CSS stays short.

### Common breakpoints

| Name | Width | Typical device |
|---|---|---|
| base | 0 and up | phones |
| `sm` | 640px | large phones |
| `md` | 768px | tablets |
| `lg` | 1024px | laptops |
| `xl` | 1280px | desktops |

Choose breakpoints where **your content breaks**, not for specific devices.

### Other useful queries

```css
@media (prefers-color-scheme: dark) { /* user chose dark mode */ }
@media (prefers-reduced-motion: reduce) { /* user wants less motion */ }
@media (hover: hover) { /* a mouse is available */ }
@media (min-width: 640px) and (max-width: 1023px) { /* a range */ }
```

### Responsive images

```html
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
  sizes="(min-width: 1024px) 50vw, 100vw"
  alt="Describe the photo"
  width="800" height="600"
/>
```

```css
img { max-width: 100%; height: auto; }
```

## 5. Container queries

A media query asks about the **window**. A **container query** asks about the **parent box**, so a component adapts wherever you place it.

![A media query looks at the window, a container query looks at the parent](assets/layout-container-query.svg "640x302")

```css
.card-wrap { container-type: inline-size; }

.card { display: grid; gap: 12px; }

@container (min-width: 480px) {
  .card { grid-template-columns: 160px 1fr; }
}
```

The same `.card` is stacked in a narrow sidebar and side by side in a wide column, with no change to its code. Container query units also exist: `cqw`, `cqi`.

## 6. The modern CSS toolbox

### CSS variables (custom properties)

```css
:root {
  --brand: #2563eb;
  --space: 1rem;
  --radius: 12px;
}

.button {
  background: var(--brand);
  padding: calc(var(--space) / 2) var(--space);
  border-radius: var(--radius);
}

.card { --brand: #16a34a; }  /* children of .card use green */
```

Unlike Sass variables, CSS variables exist **in the browser**: they follow the cascade, change with media queries and can be updated by JavaScript.

### `clamp()` for fluid typography

`clamp(min, preferred, max)` grows with the screen but never goes outside the limits.

```css
h1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3.5rem); }
.container { padding-inline: clamp(1rem, 4vw, 3rem); }
```

`min()` and `max()` work the same way for single limits: `width: min(100% - 2rem, 70rem)`.

### `:has()`: the parent selector

```css
/* A card that contains an image gets a different layout */
.card:has(img) { grid-template-columns: 120px 1fr; }

/* Highlight a form row when its input is invalid */
.field:has(input:user-invalid) { border-color: crimson; }

/* Style a label when its checkbox is checked */
label:has(input:checked) { font-weight: 600; }
```

### Native CSS nesting

No Sass needed. Nest rules inside their parent:

```css
.card {
  padding: 1rem;
  border: 1px solid #ddd;

  h3 { margin: 0; }

  &:hover { border-color: var(--brand); }

  @media (min-width: 768px) {
    padding: 1.5rem;
  }
}
```

### Other handy features

| Feature | Example |
|---|---|
| Logical properties | `margin-inline`, `padding-block` (work in every language direction) |
| `aspect-ratio` | `aspect-ratio: 16 / 9;` |
| `inset` | `inset: 0;` instead of `top/right/bottom/left` |
| `dvh` | `min-height: 100dvh;` fits phones with moving address bars |
| `color-mix()` | `color-mix(in srgb, var(--brand) 20%, white)` |
| `light-dark()` | `color: light-dark(#111, #eee);` |

## 7. Sass, CSS Modules and Tailwind

### Sass (SCSS)

Sass is a language that compiles to CSS. Install it with `npm install -D sass` (Next.js and Vite support it out of the box).

```scss
@use 'sass:color';

$brand: #2563eb;

@mixin respond($min) {
  @media (min-width: $min) { @content; }
}

.card {
  padding: 1rem;
  border: 1px solid color.adjust($brand, $lightness: 40%);

  &:hover { border-color: $brand; }

  @include respond(768px) { padding: 1.5rem; }
}
```

| Sass feature | Plain CSS today |
|---|---|
| Nesting | native nesting |
| `$variables` | CSS variables |
| `@mixin` / `@include` | none (still useful) |
| `@use` modules, functions, loops | none (still useful) |

> [!NOTE]
> Use `@use`, not `@import`. `@import` is deprecated in Sass.

### CSS Modules

A normal CSS file whose class names are **local to the component**, so styles cannot clash.

```css
/* Button.module.css */
.button { padding: 8px 16px; background: var(--brand); color: white; }
.primary { composes: button; font-weight: 700; }
```

```jsx
import styles from './Button.module.css';

export function Button() {
  return <button className={styles.button}>Save</button>;
}
```

The build turns `.button` into a unique name such as `Button_button__x7Qa2`. Next.js and Vite support CSS Modules without setup.

### Tailwind CSS

**Utility-first:** instead of writing CSS, you compose small single-purpose classes in your HTML.

```html
<button class="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
  Save
</button>
```

**Utility-first thinking**
- Each class does one thing: `px-4` is horizontal padding, `flex` is `display: flex`.
- You style in the markup, so you never invent class names or jump between files.
- Spacing, colours and sizes come from one shared scale, so designs stay consistent.
- Only the classes you use are included in the final CSS.
- Repetition is solved by **components** (a React `Button`), not by new CSS classes.

**Responsive variants** are mobile-first: an unprefixed class applies everywhere, a prefixed class applies from that width up.

```html
<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  <!-- 1 column on phones, 2 from 768px, 3 from 1024px -->
</div>
```

**State and dark variants**

```html
<a class="text-slate-700 hover:text-blue-600 focus-visible:outline dark:text-slate-200">
  Link
</a>
```

**Container query variants** (built in from Tailwind v4)

```html
<div class="@container">
  <div class="grid grid-cols-1 @md:grid-cols-2">...</div>
</div>
```

**Configuration (Tailwind v4):** setup happens in your CSS file, not in a JavaScript config.

```css
@import 'tailwindcss';

@theme {
  --color-brand: #2563eb;
  --font-heading: 'Space Grotesk', sans-serif;
  --breakpoint-3xl: 120rem;
}
```

This creates classes such as `bg-brand`, `font-heading` and `3xl:flex`. With Next.js you add `tailwindcss` and `@tailwindcss/postcss`, and import Tailwind once in your global CSS. This site is built that way.

> [!TIP]
> Use the **Tailwind CSS IntelliSense** extension in VS Code for autocomplete, and the Prettier plugin `prettier-plugin-tailwindcss` to keep class order tidy.

### Comparing the four

| | Plain CSS | CSS Modules | Sass | Tailwind |
|---|---|---|---|---|
| Setup | none | none in Next.js and Vite | install `sass` | install, plus editor tooling |
| Style clashes | possible | prevented | possible | not applicable |
| Reuse | variables, nesting, `@layer` | `composes`, shared variables | mixins, functions, loops | components and a shared scale |
| Learning curve | lowest | low | low | medium (learn the class names) |
| File switching | yes | yes | yes | rarely |
| Final CSS size | grows with the project | grows with the project | grows with the project | stays small |
| Design consistency | up to you | up to you | up to you | built in |
| Best for | small sites, learning | component libraries and apps | existing Sass codebases | fast product work, teams |

**Rule of thumb:** learn plain CSS well first. Then Tailwind for speed, CSS Modules when you want classic CSS per component, Sass when you need its functions or a project already uses it. They can be combined.

## 8. Dark mode

Three parts: the **colours as variables**, a **way to switch**, and **remembering the choice**.

```css
:root {
  color-scheme: light dark;
  --bg: #ffffff;
  --text: #111827;
}

/* Follow the system setting */
@media (prefers-color-scheme: dark) {
  :root { --bg: #0f1115; --text: #e6e8ec; }
}

/* Or a manual toggle: add class="dark" to <html> */
.dark { --bg: #0f1115; --text: #e6e8ec; }

body { background: var(--bg); color: var(--text); }
```

`color-scheme` also makes form controls and scrollbars match the theme.

**In Tailwind v4**, the `dark:` variant follows the system by default. To switch with a class (as next-themes does), declare it once:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

```html
<div class="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">...</div>
```

> [!NOTE]
> Check contrast in both themes (4.5:1 for normal text), and avoid a flash of the wrong theme by setting the class before the page paints. Libraries such as `next-themes` do this for you.

## Projects

Build these yourself. Open each in DevTools device mode and test widths from 320px to 1440px.

| # | Project | Must include |
|---|---|---|
| 1 | **Responsive landing page** | hero with `clamp()` heading, feature cards using `auto-fit` Grid, a testimonial or pricing row, a footer, mobile-first CSS, dark mode |
| 2 | **Dashboard layout** (Grid) | named grid areas (header, sidebar, main, footer), a stats row, a chart and table area, sidebar collapses on phones |
| 3 | **Responsive navbar with mobile menu** | Flexbox navbar, hamburger button on phones, menu opens and closes, keyboard and screen reader support |

### Starter: dashboard

```html
<div class="dashboard">
  <header>Dashboard</header>
  <nav aria-label="Main">Sidebar</nav>
  <main>
    <section class="stats">
      <article>Users</article>
      <article>Sales</article>
      <article>Errors</article>
    </section>
  </main>
</div>
```

```css
.dashboard {
  display: grid;
  min-height: 100dvh;
  grid-template-areas: "header" "main" "nav";
  grid-template-rows: auto 1fr auto;
}
header { grid-area: header; }
nav    { grid-area: nav; }
main   { grid-area: main; }

.stats {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
}

@media (min-width: 768px) {
  .dashboard {
    grid-template-columns: 220px 1fr;
    grid-template-areas: "header header" "nav main";
    grid-template-rows: auto 1fr;
  }
}
```

### Starter: navbar with a mobile menu

```html
<header class="site-header">
  <a class="logo" href="/">MySite</a>
  <button class="menu-button" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Main">
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</header>
```

```css
.site-header { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; }

#menu { display: none; flex-direction: column; gap: 8px; }
#menu.open { display: flex; position: absolute; inset: 56px 0 auto 0; padding: 16px; background: var(--bg); }

@media (min-width: 768px) {
  .menu-button { display: none; }
  #menu { display: flex; flex-direction: row; gap: 24px; position: static; }
}
```

```js
const button = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');

button.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    menu.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  }
});
```

**Stretch goals:** rebuild each project with Tailwind, then compare how many lines of CSS you wrote and how it felt.

### Get your work reviewed

```text
Review my responsive layout. Check: mobile-first CSS, correct use of
Flexbox vs Grid, no horizontal scroll at 320px, touch targets at
least 44px, keyboard and screen reader support for the menu, and dark
mode contrast. List each problem, explain why, and let me fix it
myself.
```

## Check yourself

1. What is the difference between the main axis and the cross axis?
2. When would you choose Grid instead of Flexbox?
3. What does `repeat(auto-fit, minmax(240px, 1fr))` do?
4. Why write CSS mobile-first?
5. What is the difference between a media query and a container query?
6. Why are CSS variables more powerful than Sass variables?
7. What does an unprefixed Tailwind class like `p-4` apply to?

### Answers

1. The main axis is the direction of the items (`flex-direction`). The cross axis is perpendicular to it.
2. When you need rows and columns together, or the layout should decide the sizes.
3. It makes as many columns as fit, each at least 240px wide, sharing the leftover space equally.
4. Phones get the simplest styles, and bigger screens add rules with `min-width`.
5. A media query checks the window. A container query checks the parent element.
6. They live in the browser: they follow the cascade, respond to media queries and can be changed by JavaScript.
7. All screen sizes. Prefixed classes like `md:p-4` apply from that breakpoint up.
