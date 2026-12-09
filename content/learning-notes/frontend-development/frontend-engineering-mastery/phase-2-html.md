---
title: Phase 2 — HTML
description: ''
tags: []
updated: '2026-12-08'
---

**Goal:** write clean, meaningful and accessible HTML.

> [!TIP]
> Type every example yourself, open it in the browser and inspect it in DevTools. Finish with the [three projects](#projects).

## Concepts to master

| # | Topic | You are done when you can... |
|---|---|---|
| 1 | Document structure | write the skeleton from memory |
| 2 | Elements and attributes | name the parts of a tag |
| 3 | Text, lists, links, images, tables | pick the right element |
| 4 | Forms and validation | build a form that checks input |
| 5 | Semantic HTML | lay out a page without relying on `div` |
| 6 | Meta tags, accessibility, SEO | review your own page |

## Mastery prompt

```text
Teach me HTML from beginner to professional level.
Cover: document structure, elements, attributes, headings, text,
lists, links, images, tables, forms and every important input type,
form validation attributes, semantic HTML (header, nav, main,
section, article, aside, footer), meta tags, accessibility basics
(alt text, labels, ARIA basics), and SEO basics.
Explain why semantic HTML matters for accessibility and SEO.
Show bad HTML next to good HTML.
Make me build: a personal profile page, a blog article page, and a
registration form.
Review my HTML for semantics and accessibility.
```

## 1. Document structure

**Analogy:** a letter. The `head` is the envelope (information about the page). The `body` is the letter (what people read).

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Page title</title>
  </head>
  <body>
    <h1>Hello</h1>
  </body>
</html>
```

```text
 html
 ├── head          not shown on the page
 │   ├── meta
 │   └── title     shown on the browser tab
 └── body          shown on the page
     └── h1
```

| Line | Why it is there |
|---|---|
| `<!doctype html>` | use modern standards mode |
| `lang="en"` | screen readers pronounce correctly |
| `charset="utf-8"` | all characters display correctly |
| `viewport` | the page fits phone screens |

## 2. Elements, tags and attributes

```text
   <a href="/about">About me</a>
    |  \________/  \______/ \_/
   tag  attribute   content  closing tag

   \___________ element ___________/
```

- **Void elements** have no closing tag: `img`, `input`, `br`, `meta`.
- **Nest properly:** close the inner element first.
- **Global attributes** work almost everywhere: `id` (unique), `class` (reusable), `title`, `hidden`, `data-*`.
- **Block** elements such as `p` start on a new line. **Inline** elements such as `a` stay in the text.

## 3. Headings and text

Use one `h1` for the page topic and do not skip levels. Choose headings by meaning, not size.

```text
 h1  My Cooking Blog
 ├── h2  Recipes
 │   ├── h3  Soup
 │   └── h3  Bread
 └── h2  About me
```

| Element | Meaning |
|---|---|
| `p` | paragraph |
| `strong` | important |
| `em` | stressed |
| `code`, `pre` | code, and code that keeps its spacing |
| `blockquote` | a quotation |
| `br` | line break inside text, not for spacing |

## 4. Lists

```html
<ul>
  <li>Milk</li>
  <li>Eggs</li>
</ul>

<ol>
  <li>Boil water</li>
  <li>Add tea</li>
</ol>

<dl>
  <dt>HTML</dt>
  <dd>Structure of a page</dd>
</dl>
```

`ul` when order does not matter, `ol` when it does, `dl` for term and description pairs.

## 5. Links and images

```html
<a href="https://developer.mozilla.org">MDN</a>
<a href="about.html">About</a>
<a href="#contact">Jump to contact</a>
<a href="mailto:you@example.com">Email me</a>
<a href="https://example.com" target="_blank" rel="noopener">New tab</a>

<img src="cat.jpg" alt="Grey cat asleep on a laptop"
     width="600" height="400" loading="lazy" />

<figure>
  <img src="chart.png" alt="Sales doubled from May to June" />
  <figcaption>Monthly sales</figcaption>
</figure>
```

| Image situation | `alt` |
|---|---|
| gives information | describe the information |
| is a link or button | describe where it goes or what it does |
| pure decoration | `alt=""` (empty, but present) |

Set `width` and `height` so the page does not jump while loading. Do not lazy-load the main image at the top.

## 6. Tables

Use tables for data, never for page layout.

```html
<table>
  <caption>Class marks</caption>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Marks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Asha</th>
      <td>91</td>
    </tr>
  </tbody>
</table>
```

`colspan` and `rowspan` make a cell cover several columns or rows.

## 7. Forms

```text
 user types --> browser validates --> submit --> server validates again
```

```html
<form action="/signup" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />
  <button type="submit">Sign up</button>
</form>
```

- `label for` must match the input `id`.
- `name` is the key sent to the server. Without it, the value is not sent.
- Use `post` for passwords and changes, `get` for searches.

### Input types

| Type | Use for |
|---|---|
| `text` | short text |
| `email`, `tel`, `url` | contact details, with the right phone keyboard |
| `password` | hidden text |
| `search` | search boxes |
| `number` | quantities (not phone numbers or PINs) |
| `range` | a slider |
| `date`, `time`, `datetime-local`, `month`, `week` | dates and times |
| `checkbox` | any number of choices |
| `radio` | one choice from a group with the same `name` |
| `file` | uploads (the form needs `enctype="multipart/form-data"`) |
| `color` | colour picker |
| `hidden` | data the user does not see (but can still change) |
| `submit`, `reset`, `button` | actions (`button` elements are usually better) |

Related elements: `textarea`, `select` with `option`, `datalist`, `fieldset` with `legend`.

### Validation attributes

| Attribute | Rule |
|---|---|
| `required` | cannot be empty |
| `minlength`, `maxlength` | text length |
| `min`, `max`, `step` | number and date limits |
| `pattern` | must match a regular expression |
| `type="email"` | must look like an email |
| `autocomplete` | helps browsers fill the field |

> [!NOTE]
> Browser validation is for convenience only. Anyone can bypass it, so the server must check again.

## 8. Semantic HTML

Semantic elements say what content **is**.

```text
 +--------------------------------------+
 | header      logo, site name          |
 |  nav        main links               |
 +--------------------------------------+
 | main                      | aside    |
 |  article                  | related  |
 |   section                 | links    |
 |   section                 |          |
 +--------------------------------------+
 | footer      contact, copyright       |
 +--------------------------------------+
```

| Element | Use for |
|---|---|
| `header` | introduction of a page or article |
| `nav` | major navigation |
| `main` | the main content, one visible per page |
| `article` | content that makes sense on its own |
| `section` | a themed group, usually with a heading |
| `aside` | side content |
| `footer` | closing information |
| `div`, `span` | no meaning, for styling only |

**Why it matters:** screen reader users jump between landmarks and headings. Search engines understand the structure better. Your team reads the code faster. Semantics help SEO but do not guarantee ranking.

## 9. Bad HTML and good HTML

**Page layout**

```html
<!-- Bad -->
<div class="header">
  <div class="big">My Blog</div>
</div>
<div class="content">...</div>

<!-- Good -->
<header>
  <h1>My Blog</h1>
</header>
<main>...</main>
```

**Buttons**

```html
<!-- Bad: no keyboard support -->
<div onclick="save()">Save</div>

<!-- Good -->
<button type="button" onclick="save()">Save</button>
```

**Forms**

```html
<!-- Bad: the placeholder disappears when typing -->
<input type="text" placeholder="Email" />

<!-- Good -->
<label for="mail">Email</label>
<input id="mail" name="mail" type="email" autocomplete="email" />
```

**Links**

```html
<!-- Bad -->
<a href="fees.pdf">Click here</a>

<!-- Good -->
<a href="fees.pdf">Download the fee list (PDF)</a>
```

> [!TIP]
> A link goes somewhere. A button does something.

## 10. Meta tags

```html
<title>Chocolate Cake Recipe | Asha's Kitchen</title>
<meta name="description" content="A simple cake in 40 minutes." />
<link rel="canonical" href="https://example.com/cake" />

<!-- preview card when the link is shared -->
<meta property="og:title" content="Chocolate Cake Recipe" />
<meta property="og:description" content="A simple cake in 40 minutes." />
<meta property="og:image" content="https://example.com/cake.jpg" />
```

## 11. Accessibility basics

- Every image has an `alt`, every input has a label.
- Everything works with the keyboard: test with `Tab`, `Enter` and `Space`.
- Never remove the focus outline without replacing it.
- Do not use colour alone to give information.
- Keep strong contrast between text and background.

### ARIA basics

ARIA adds information for assistive technology. It does **not** add behaviour.

> [!NOTE]
> First rule of ARIA: if a native HTML element does the job, use it instead.

| Attribute | Use |
|---|---|
| `aria-label` | name a control that has no visible text |
| `aria-describedby` | link extra help or an error to a field |
| `aria-expanded` | say whether a menu is open (update it with JavaScript) |
| `aria-live="polite"` | announce messages that appear later |
| `aria-hidden="true"` | hide decoration from screen readers (never on focusable items) |

```html
<button type="button" aria-label="Close">×</button>
```

## 12. SEO basics

- A unique, clear `title` and description on each page.
- One `h1` and a logical heading order.
- Descriptive link text, image `alt` and readable URLs.
- Fast, mobile-friendly pages served over HTTPS.
- Useful, original content matters most.
- `robots.txt` guides crawlers and a sitemap lists your pages.

## Projects

Build these yourself before looking anything up.

| # | Project | Must include |
|---|---|---|
| 1 | Personal profile page (`profile.html`) | `header`, `nav`, `main`, photo with `alt`, skills list, contact link, `footer` |
| 2 | Blog article page (`article.html`) | `article`, one `h1`, `h2` sections, `time`, `figure`, a table, `aside`, meta description |
| 3 | Registration form (`register.html`) | name, email, password, date of birth, radio group in a `fieldset`, `select`, `textarea`, terms checkbox, validation |

Starter for project 3, then complete it:

```html
<main>
  <h1>Create your account</h1>
  <form action="/register" method="post">
    <label for="name">Full name</label>
    <input id="name" name="name" required autocomplete="name" />

    <label for="pw">Password</label>
    <input id="pw" name="password" type="password" required
           minlength="8" autocomplete="new-password"
           aria-describedby="pw-help" />
    <p id="pw-help">At least 8 characters.</p>

    <button type="submit">Register</button>
  </form>
</main>
```

## Get your HTML reviewed

Paste your code with this prompt:

```text
Review my HTML for semantics and accessibility.
List each problem, explain why it matters, and show the fix.
Do not rewrite the whole page. Tell me if it is ready.
```

Check first:

1. Run it through `validator.w3.org`.
2. Run **Lighthouse** in DevTools (Accessibility and SEO).
3. Use only the keyboard to fill in your form.

## Check yourself

1. What is the difference between `head` and `body`?
2. When is `alt=""` correct?
3. Why does an input need a `name` and a label?
4. `article` or `section`: which makes sense on its own?
5. Why validate on the server too?

### Answers

1. `head` holds information about the page, `body` holds what is shown.
2. When the image is only decoration.
3. `name` sends the value, the label tells people what the field is.
4. `article`.
5. Browser checks can be bypassed.
