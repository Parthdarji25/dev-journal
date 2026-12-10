---
title: Diffusion Model
summary: A generative model that learns to turn random noise step by step into new images, audio or video.
resources:
  - title: What are diffusion models? (Lil'Log)
    url: https://lilianweng.github.io/posts/2021-07-11-diffusion-models/
  - title: Denoising Diffusion Probabilistic Models (Ho et al., 2020)
    url: https://arxiv.org/abs/2006.11239
updated: 2026-12-09
---

**Diffusion models** create new data, such as images, audio or video, by **starting with random noise and gradually turning it into something meaningful.**

**Two processes**

1. **Forward diffusion (training):** real data is slowly corrupted with noise until only noise is left.
2. **Reverse diffusion (generation):** the model **learns to undo the noise step by step**. To make something new, it starts from pure noise and applies the reverse steps, often guided by a text prompt.

By learning to reverse the noise, the model learns how to generate high-quality samples from scratch.

**Used for:** text-to-image tools such as Stable Diffusion, DALL·E and Midjourney.

**Compared with GANs:** training is more stable and the quality is usually higher, but generating an image takes many steps, so it is slower.
