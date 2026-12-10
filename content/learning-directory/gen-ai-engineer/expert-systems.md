---
title: Expert Systems
summary: Early AI programs that copy a human expert by combining hand-written rules with a knowledge base.
resources:
  - title: Expert system (Wikipedia)
    url: https://en.wikipedia.org/wiki/Expert_system
updated: 2026-12-09
---

An **expert system** is an advanced **rule-based system** from the 1960s and 1970s. It tries to answer questions the way a human specialist, such as a doctor, would.

```text
Rules (decision tree)  ->  Knowledge base  ->  Semantic search  ->  Answer
```

- **Rules / decision tree:** yes/no conditions written by hand (`if fever and cough then ...`).
- **Knowledge base:** a store of facts collected from human experts.
- **Semantic search:** finding the facts that match the *meaning* of a question.

**Limits:** humans had to write every rule and fact. That was slow and costly, and the system failed on anything nobody had anticipated. This is the problem machine learning solved by learning the rules from data.
