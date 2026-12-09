---
title: Phase 3 — CSS Fundamentals
description: ''
tags: []
updated: '2026-12-08'
---

**Goal:** go from CSS basics to a strong intermediate level.

> [!TIP]
> Try each example, then change one value at a time in DevTools. Finish with the [bug fixes](#fix-these-layout-bugs) and [three sections](#recreate-three-website-sections).

## Concepts to master

| # | Topic | You are done when you can... |
|---|---|---|
| 1 | Selectors, specificity, cascade | say which rule wins and why |
| 2 | Box model and units | predict an element's size |
| 3 | Colour and typography | make text easy to read |
| 4 | Display, position, z-index | place anything and fix overlaps |
| 5 | Pseudo-classes and pseudo-elements | style states without extra HTML |
| 6 | Transitions, transforms, animations | add smooth, safe motion |

## Mastery prompt

```text
Teach me CSS from fundamentals to a strong intermediate level.
Cover: selectors, specificity calculation, the cascade, inheritance,
the box model, box-sizing, units, colors, typography, display,
position (static, relative, absolute, fixed, sticky), z-index and
stacking contexts, pseudo-classes, pseudo-elements, transitions,
transforms and animations.
Explain specificity with numerical examples.
Explain why z-index sometimes "doesn't work."
Give me layout bugs to fix.
Make me recreate 3 real website sections pixel-perfect from a
description.
```

## 1. How CSS works

```text
   .card      {  color  :  navy ;  }
  selector       property   value
              \____ declaration ___/
```

```html
<link rel="stylesheet" href="style.css" />
```

Prefer an external file over `style="..."` in the HTML.

## 2. Selectors

| Selector | Matches |
|---|---|
| `p` | every paragraph |
| `.card` | class `card` |
| `#top` | id `top` |
| `*` | everything |
| `[type="email"]` | an attribute value |
| `h1, h2` | both |
| `nav a` | links anywhere inside `nav` |
| `ul > li` | direct children |
| `h2 + p` | the paragraph right after an `h2` |
| `h2 ~ p` | all later sibling paragraphs |

## 3. Specificity

![Specificity score of #menu .item a::before is 1, 1, 2](assets/css-specificity.svg "640x270")

**Analogy:** a score with three columns. Compare from left to right. A higher left column always wins.

```text
 ( IDs , classes/attributes/pseudo-classes , elements/pseudo-elements )
```

| Selector | Score |
|---|---|
| `p` | (0,0,1) |
| `.note` | (0,1,0) |
| `p.note` | (0,1,1) |
| `nav ul li a:hover` | (0,1,4) |
| `#menu a` | (1,0,1) |
| `#menu .item a::before` | (1,1,2) |

```css
p          { color: black; }  /* (0,0,1) */
.note      { color: blue; }   /* (0,1,0) */
#intro     { color: green; }  /* (1,0,0) wins */
```

```html
<p id="intro" class="note">I am green</p>
```

- Eleven classes still lose to one ID. Columns do not carry over.
- Equal score: the **later** rule wins.
- `:where()` adds zero. `:is()`, `:not()` and `:has()` take the score of their strongest argument.
- Inline `style` beats selectors. `!important` beats normal rules, so avoid it.

## 4. Cascade and inheritance

When rules conflict, the browser decides in this order (simplified):

```text
 1. Origin and importance   (your !important beats your normal CSS)
 2. Cascade layers          (@layer)
 3. Specificity
 4. Order in the file       (last one wins)
```

**Inheritance:** children copy some properties from parents.

| Inherited | Not inherited |
|---|---|
| `color`, `font-family`, `font-size`, `line-height`, `text-align` | `margin`, `padding`, `border`, `width`, `background` |

Use `inherit`, `initial` or `unset` to control it.

## 5. Box model

![Box model: content, padding, border and margin](assets/css-box-model.svg "640x360")

```css
.box { width: 200px; padding: 20px; border: 5px solid; }
```

| `box-sizing` | Visible width |
|---|---|
| `content-box` (default) | 200 + 40 + 10 = **250px** |
| `border-box` | **200px** |

```css
*, *::before, *::after { box-sizing: border-box; }
```

Vertical margins of neighbouring blocks can **collapse**: 30px and 20px give a 30px gap, not 50px.

## 6. Units

| Unit | Relative to | Good for |
|---|---|---|
| `px` | fixed CSS pixel | borders, shadows |
| `%` | usually the parent | widths |
| `em` | the element's font size (for `font-size`, the parent's) | button padding |
| `rem` | the root font size, usually 16px | text and spacing |
| `vw` | 1% of viewport width | fluid layouts |
| `vh` | 1% of viewport height | full-screen sections |

`1.5rem` is 24px at the default. On phones, `dvh` handles the moving address bar better than `vh`. `clamp(1.5rem, 4vw, 3rem)` gives a size that scales within limits.

## 7. Colours

```css
color: navy;
color: #1d4ed8;
color: rgb(29 78 216);
color: rgb(29 78 216 / 50%);
color: hsl(224 76% 48%);   /* hue, saturation, lightness */
```

Store colours in variables:

```css
:root { --brand: #1d4ed8; }
.button { background: var(--brand); }
```

Normal text needs a contrast ratio of at least **4.5:1**.

## 8. Typography

```css
body {
  font-family: system-ui, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
}
article { max-width: 65ch; }
h1 { font-weight: 700; letter-spacing: -0.02em; }
```

Left-align long text, keep lines around 45 to 75 characters and use no more than two font families.

## 9. Display

![Block, inline and inline-block boxes compared](assets/css-display.svg "640x315")

| Value | New line? | Accepts width and height? |
|---|---|---|
| `block` | Yes | Yes |
| `inline` | No | No |
| `inline-block` | No | Yes |
| `none` | removed from layout | |
| `flex`, `grid` | Yes | Yes, and they arrange children |

Centre anything:

```css
.parent { display: grid; place-items: center; }
```

## 10. Position

![Static, relative, absolute, fixed and sticky positioning](assets/css-position.svg "640x365")

| Value | Placed relative to | Keeps its space? |
|---|---|---|
| `static` | normal flow (default) | Yes |
| `relative` | its own normal spot | Yes |
| `absolute` | nearest positioned ancestor | No |
| `fixed` | the viewport | No |
| `sticky` | scroll area, after a threshold | Yes |

```css
.card  { position: relative; }
.badge { position: absolute; top: 8px; right: 8px; }
.bar   { position: sticky; top: 0; }
```

> [!NOTE]
> `sticky` needs a value such as `top`. It can fail if an ancestor has `overflow: hidden` or `auto`, or if the parent is no taller than the element. A `transform` on an ancestor also makes `fixed` behave like `absolute`.

## 11. z-index and stacking contexts

**Analogy:** folders on a desk. A page inside a lower folder can never rise above a higher folder, whatever number it has.

![A popup with z-index 9999 stays below the header because its parent is lower](assets/css-stacking-context.svg "640x285")

### Why z-index "doesn't work"

| Cause | Fix |
|---|---|
| element is `static` (and not a flex or grid child) | add `position: relative` |
| trapped in a parent's stacking context | raise the parent or move the element out |
| an ancestor created a context by accident | find and remove the cause |

Things that create a stacking context: positioned element with a `z-index`, `position: fixed` or `sticky`, `opacity` below 1, `transform`, `filter`, and `isolation: isolate`.

## 12. Pseudo-classes and pseudo-elements

A **pseudo-class** (`:`) styles a state. A **pseudo-element** (`::`) styles a part.

```css
a:hover { text-decoration: underline; }
button:focus-visible { outline: 3px solid orange; }
button:disabled { opacity: 0.5; }
input:user-invalid { border-color: crimson; }
li:first-child { font-weight: bold; }
tr:nth-child(even) { background: #f3f4f6; }

.required::after { content: " *"; color: crimson; }
p::first-line { font-weight: 600; }
input::placeholder { color: #6b7280; }
::selection { background: gold; }
```

`::before` and `::after` need `content`.

## 13. Transitions, transforms and animations

```css
.button { transition: transform 200ms ease, background-color 200ms ease; }
.button:hover { transform: translateY(-2px) scale(1.03); }
```

Transforms: `translate`, `scale`, `rotate`, `skew`.

```css
@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
.hero { animation: fade-up 600ms ease both; }

@media (prefers-reduced-motion: reduce) {
  .hero { animation: none; }
  .button { transition: none; }
}
```

| | Transition | Animation |
|---|---|---|
| Starts | when a value changes | by itself |
| Steps | start and end | many, with `@keyframes` |
| Repeats | No | Yes |

## Fix these layout bugs

Copy each into a file, find the cause, then check the answers.

**Bug 1:** the box is wider than the screen.

```css
.box { width: 100%; padding: 20px; }
```

**Bug 2:** the width is ignored.

```css
span.tag { width: 120px; }
```

**Bug 3:** the badge sits in the page corner, not the card corner.

```css
.card  { border: 1px solid; }
.badge { position: absolute; top: 0; right: 0; }
```

**Bug 4:** the menu hides behind the content.

```css
.header  { position: relative; z-index: 1; }
.menu    { position: absolute; z-index: 999; }
.content { position: relative; z-index: 2; }
```

**Bug 5:** the button stays blue.

```css
#nav .button { background: blue; }
.button.active { background: red; }
```

### Bug answers

1. Add `box-sizing: border-box`.
2. Inline elements ignore width. Use `inline-block`.
3. Add `position: relative` to `.card`.
4. The menu is trapped in the header's context. Give `.header` a z-index above 2.
5. `(1,1,0)` beats `(0,2,0)`. Use `#nav .button.active`.

## Recreate three website sections

Use the exact values. Add `body { margin: 0; font-family: Arial, sans-serif; }` and `border-box` first.

### Section 1: navigation bar

- Height 64px, white, bottom border 1px `#e5e7eb`, side padding 32px.
- Logo on the left: 20px bold `#111827`.
- Three links on the right: 15px `#4b5563`, 24px apart.
- Last item is a button: `#2563eb`, white text, padding 8px 16px, radius 6px.
- Sticks to the top when scrolling.

### Section 2: hero

- Background `#0f172a`, padding 96px 24px, centred text.
- Heading: 48px bold white, line height 1.1, max width 640px.
- Paragraph: 18px `#cbd5e1`, max width 520px, 16px below the heading.
- Button: 32px below, `#38bdf8`, text `#0f172a`, padding 14px 28px, radius 8px.
- Button lifts 2px on hover in 200ms.

### Section 3: pricing card

- Width 320px, padding 32px, border 1px `#e5e7eb`, radius 12px.
- Shadow `0 10px 30px rgb(0 0 0 / 8%)`.
- "Popular" badge: 12px from the top and right, `#fef3c7`, 12px text, fully rounded.
- Plan name 18px, price 40px bold, "/month" 14px grey.
- Four features with a green tick made by `::before`, 12px apart.
- Full-width button at the bottom, 44px high.

**Check your work:** take a screenshot, compare it with the values in DevTools (Computed tab), then paste your code and ask:

```text
Compare my CSS with the description. List every mismatch and any bad
practice, explain why, and let me fix it myself.
```

## Check yourself

1. Which wins: `#a` or `.b.c.d`?
2. What does `border-box` include in the width?
3. `em` or `rem`: which uses the root size?
4. What does `absolute` position against?
5. Why can `z-index: 9999` still be hidden?

### Answers

1. `#a`.
2. Content, padding and border.
3. `rem`.
4. The nearest positioned ancestor, or the page if there is none.
5. Its parent's stacking context sits below.
