---
title: Perceptron
summary: The simplest artificial neuron, which multiplies inputs by weights, adds them up and applies an activation function to give an output.
resources:
  - title: Perceptron (Wikipedia)
    url: https://en.wikipedia.org/wiki/Perceptron
  - title: Multilayer perceptrons (Dive into Deep Learning)
    url: https://d2l.ai/chapter_multilayer-perceptrons/mlp.html
updated: 2026-12-09
---

A **perceptron** is a tiny model inspired by a human neuron. It was introduced in the 1950s (Frank Rosenblatt, 1958) and is the building block of every neural network.

**How it works**

1. Take the inputs `x1, x2 ... xn`.
2. Multiply each by its **weight** `w1, w2 ... wn` (how important that input is).
3. Add everything up: the **weighted sum** `Σ wi·xi` (plus a bias).
4. Pass the sum through an **activation function** that decides the output `ŷ`, for example yes or no.

```python
def perceptron(inputs, weights, bias):
    total = sum(x * w for x, w in zip(inputs, weights)) + bias
    return 1 if total > 0 else 0  # step activation
```

**Learning** means adjusting the weights until the outputs are right. A single perceptron can only separate data with a straight line, so stacking many of them in layers gave us the neural network.
