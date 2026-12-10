---
title: Neural Network
summary: A model made of layers of connected artificial neurons that learns patterns by adjusting its weights from data.
resources:
  - title: What is a neural network? (IBM)
    url: https://www.ibm.com/think/topics/neural-networks
  - title: But what is a neural network? (3Blue1Brown)
    url: https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi
updated: 2026-12-09
---

A **neural network** (also called an **ANN**) connects many perceptron-like neurons in layers:

- **Input layer:** receives the raw data (numbers, pixels, tokens).
- **Hidden layers:** each neuron weighs its inputs and passes a result on. More hidden layers means a "deeper" network, which is why it is called **deep learning**.
- **Output layer:** gives the prediction.

**How it learns**

1. **Forward pass:** data flows through the layers and produces a prediction.
2. **Loss:** compare the prediction with the correct answer to get an error.
3. **Backpropagation:** send the error backwards so each weight knows how to change.
4. **Gradient descent:** nudge the weights to reduce the error. Repeat many times.

Different shapes of network suit different data: **ANN** for tables, **CNN** for images, **RNN / LSTM** for sequences, and **Transformers** for almost everything in modern Gen AI.
