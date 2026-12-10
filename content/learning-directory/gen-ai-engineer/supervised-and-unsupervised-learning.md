---
title: Supervised and Unsupervised Learning
summary: Supervised learning learns from data with answers (labels), while unsupervised learning finds structure in data without them.
resources:
  - title: Supervised learning (scikit-learn)
    url: https://scikit-learn.org/stable/supervised_learning.html
  - title: Unsupervised learning (scikit-learn)
    url: https://scikit-learn.org/stable/unsupervised_learning.html
updated: 2026-12-09
---

| | **Supervised** | **Unsupervised** |
|---|---|---|
| Data has a target (answer) column? | Yes | No |
| Goal | Predict the answer for new data | Find hidden structure |
| Main types | **Regression** (numeric target) and **Classification** (category target) | **Clustering** (group similar rows) |
| Examples | House price (regression), spam or not spam (classification) | Grouping customers by behaviour |

**Quick rule:** if you can name the column you want to predict, it is supervised. If you only want to see how the data groups itself, it is unsupervised.

Generative models use both kinds of training.
