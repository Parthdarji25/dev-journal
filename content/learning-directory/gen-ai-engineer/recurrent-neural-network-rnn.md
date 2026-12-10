---
title: Recurrent Neural Network (RNN)
summary: A neural network with a feedback loop that reads sequences such as text and audio one step at a time.
resources:
  - title: The unreasonable effectiveness of RNNs (Andrej Karpathy)
    url: https://karpathy.github.io/2015/05/21/rnn-effectiveness/
  - title: Sequence models (Dive into Deep Learning)
    url: https://d2l.ai/chapter_recurrent-neural-networks/index.html
updated: 2026-12-09
---

An **RNN = ANN + a feedback loop.** The output of one step is fed back in at the next step, so the network remembers what it has already seen.

**Why it exists:** text and audio are **sequences**, where order matters. In *"My name is Parth"*, the word "Parth" only makes sense after the words before it. A plain ANN has no memory of earlier inputs.

**Used for:** text prediction, speech recognition, translation, time series.

**Problem:** in long sequences a basic RNN forgets the early parts, and it must read one step at a time, which is slow. LSTM and GRU added better memory, and the Transformer later replaced the whole approach.
