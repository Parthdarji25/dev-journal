---
title: DOM Manipulation
summary: Changing a web page from JavaScript by finding elements in the DOM tree and editing them.
resources:
  - title: Introduction to the DOM (MDN)
    url: https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction
  - title: DOM tree and nodes (javascript.info)
    url: https://javascript.info/dom-nodes
updated: 2026-12-09
---

The **DOM** (Document Object Model) is the browser's live, in-memory tree of your HTML page. Every tag becomes a node that JavaScript can read and change. Changing the DOM changes what the user sees, without reloading the page.

The usual steps are: find an element, change it, and (optionally) react to the user.

```js
const title = document.querySelector('h1'); // find
title.textContent = 'Hello!'; // change text
title.classList.add('highlight'); // change styling via a class

const item = document.createElement('li'); // create
item.textContent = 'New item';
document.querySelector('ul').append(item); // insert
```

**Good habits**

- Prefer `textContent` over `innerHTML` for user-provided text, because `innerHTML` can run injected HTML (XSS).
- Change classes instead of inline styles, so CSS stays in your stylesheet.
- Batch many changes together, because each one can make the browser re-calculate the layout.
