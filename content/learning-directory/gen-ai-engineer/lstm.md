---
title: LSTM (Long Short-Term Memory)
summary: A type of RNN with gates that decide what to remember and what to forget, so it handles longer sequences.
resources:
  - title: Understanding LSTM networks (colah's blog)
    url: https://colah.github.io/posts/2015-08-Understanding-LSTMs/
updated: 2026-12-09
---

An **LSTM** is a special RNN built to fix its short memory. It was created in the 1990s.

**The idea:** the network carries a **memory cell** through the sequence, and three **gates** control it:

- **Forget gate:** what old information to throw away.
- **Input gate:** what new information to store.
- **Output gate:** what to pass on as the output at this step.

**Used for:** language modelling, translation, speech recognition and time series, before Transformers took over.

**Related:** **GRU** is a simpler version with fewer gates. Both still read one step at a time, which is why the Transformer's attention replaced them in modern LLMs.
