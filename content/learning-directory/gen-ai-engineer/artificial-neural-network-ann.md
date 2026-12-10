---
title: Artificial Neural Network (ANN)
summary: The basic feed-forward neural network, made of input, hidden and output layers, and the foundation of deep learning.
resources:
  - title: Multilayer perceptrons (Dive into Deep Learning)
    url: https://d2l.ai/chapter_multilayer-perceptrons/mlp.html
  - title: What is a neural network? (IBM)
    url: https://www.ibm.com/think/topics/neural-networks
updated: 2026-12-09
---

An **ANN** passes data in one direction: **input layer, hidden layers, output layer**. Every neuron in one layer connects to every neuron in the next, and each connection has a **weight**.

- Best for **tabular data**, such as predicting a house price from its features.
- Trained with **backpropagation** and gradient descent.
- Origins in the 1950s to 1960s, made practical in the 1980s.

**Why it matters:** the ANN is the fundamental unit of deep learning. CNNs, RNNs and GANs are all ANNs specialised for a data type or task.

For the one-neuron version, see perceptron.
