---
title: Event Delegation
summary: Attaching one event listener to a parent element to handle events from all of its children.
resources:
  - title: Event delegation (javascript.info)
    url: https://javascript.info/event-delegation
  - title: Bubbling and capturing (javascript.info)
    url: https://javascript.info/bubbling-and-capturing
updated: 2026-12-09
---

Most events **bubble**: after firing on the clicked element, they travel up through its parents. Event delegation uses this by putting a single listener on a parent and checking which child caused the event.

```js
document.querySelector('#todo-list').addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (!item) return; // click was not on a list item
  item.classList.toggle('done');
});
```

**Why use it**

- One listener instead of hundreds, so it uses less memory.
- Items added later (for example from an API) work automatically, with no need to attach new listeners.

**Watch out:** a few events, such as `focus` and `blur`, do not bubble. Use `focusin` and `focusout` for those.
