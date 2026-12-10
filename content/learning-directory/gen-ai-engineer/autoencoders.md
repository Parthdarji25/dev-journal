---
title: Autoencoders
summary: A neural network that compresses its input into a small code and then rebuilds the input from that code.
resources:
  - title: Introduction to autoencoders (DataCamp)
    url: https://www.datacamp.com/tutorial/introduction-to-autoencoders
updated: 2026-12-09
---

An **autoencoder** has two parts:

```text
Input  ->  Encoder  ->  Small code (latent space)  ->  Decoder  ->  Rebuilt input
```

- **Encoder:** squeezes the input into a short, dense **code**.
- **Decoder:** tries to rebuild the original input from that code.

It is trained to make the rebuilt output match the input, which forces the code to keep only what matters. No labels are needed, so it is **unsupervised**.

**Used for:** compression, noise removal, anomaly detection and learning useful features.

**Variational Autoencoder (VAE):** learns a *probability distribution* for the code instead of one fixed point. You can sample from it to **generate new data**, which makes the VAE a generative model.
