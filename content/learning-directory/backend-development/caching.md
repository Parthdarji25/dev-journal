---
title: Caching
summary: Keeping a copy of expensive-to-get data somewhere fast so repeat requests are quicker.
resources:
  - title: HTTP caching (MDN)
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching
  - title: What is caching? (AWS)
    url: https://aws.amazon.com/caching/
updated: 2026-12-09
---

A **cache** stores the result of slow work, such as a database query or an API call, so the next request can reuse it instead of repeating the work.

**Where caches live**

- **Browser / CDN:** controlled by HTTP headers like `Cache-Control: max-age=3600`.
- **In-memory store** (Redis, Memcached): shared by your servers, very fast.
- **Inside the app:** a simple in-process map for small, hot data.

**The hard part is invalidation.** Cached data can go stale, so you choose a rule:

- **TTL (time to live):** the entry expires after a set time.
- **Write-through / explicit delete:** update or remove the cached copy whenever the source data changes.

Rule of thumb: cache data that is read often and changes rarely.
