---
title: GANs (Generative Adversarial Networks)
summary: Two neural networks, a generator and a discriminator, compete until the generator makes data that looks real.
resources:
  - title: Generative Adversarial Networks (Goodfellow et al., 2014)
    url: https://arxiv.org/abs/1406.2661
updated: 2026-12-09
---

**GANs** were introduced by **Ian Goodfellow in 2014**. They generate new data (images, audio, text) that **looks real**.

| Network | Role |
|---|---|
| **Generator** | Makes fake data, such as fake images, from random noise |
| **Discriminator** | Tries to tell whether data is real or fake |

They **compete like a game**. The discriminator gets better at spotting fakes, which forces the generator to make better fakes, until the fakes are hard to tell apart from real data. Both are ANNs.

**Used for:** image generation, face generation and deepfake photo and video.

**Limits:** training is unstable, and GANs suit *homogeneous* tasks (image to image). Diffusion models and Transformers now lead image and text generation.
