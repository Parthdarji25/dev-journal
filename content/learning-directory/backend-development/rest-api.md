---
title: REST API
summary: A style of web API where resources have URLs and standard HTTP methods act on them.
resources:
  - title: REST (MDN glossary)
    url: https://developer.mozilla.org/en-US/docs/Glossary/REST
  - title: RESTful API tutorials
    url: https://restfulapi.net/
updated: 2026-12-09
---

REST (Representational State Transfer) models your data as **resources**, each with its own URL, and uses the normal HTTP methods to work with them.

| Method   | Example                | Meaning              |
| -------- | ---------------------- | -------------------- |
| `GET`    | `GET /users/42`        | Read a user          |
| `POST`   | `POST /users`          | Create a user        |
| `PUT`    | `PUT /users/42`        | Replace a user       |
| `PATCH`  | `PATCH /users/42`      | Change part of one   |
| `DELETE` | `DELETE /users/42`     | Remove a user        |

**Key ideas**

- **Stateless:** every request carries everything the server needs; the server remembers nothing between requests.
- **Status codes tell the result:** `200` OK, `201` created, `400` bad request, `404` not found, `500` server error.
- Use nouns in URLs (`/orders`), not verbs (`/getOrders`).
