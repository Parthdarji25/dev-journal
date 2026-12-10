---
title: 'Generative AI Complete History, Part 1: Classical AI vs Modern AI, and AI vs ML vs DL vs Gen AI'
description: 'How AI grew from hand-written rules in the 1950s to Transformers and LLMs. Learn how AI, ML, DL and Gen AI relate, how discriminative and generative models differ, and how GANs and diffusion models work.'
tags:
  - GenAI
  - AI History
  - Machine Learning
  - Deep Learning
  - Neural Networks
  - GAN
  - Diffusion
  - Transformer
  - LLM
type: note
updated: '2026-12-09'
---

**Lecture 2.** Lecture 1 was the roadmap (see the GenAI syllabus chapter). This lecture answers one question: *where does Generative AI come from?* You cannot understand LLMs properly until you know what came before them and why each step was invented.

> [!TIP]
> Read the history as a chain of **problems and fixes**. Each new idea exists because the previous one hit a wall. If you remember the wall, you remember the idea.

## 1. What is AI?

**AI = Artificial + Intelligence.**

- **Artificial** means the intelligence is built *mathematically*, with equations and algorithms, not biology.
- **Intelligence** means it copies what *humans* do: learn, think and apply logic.

So AI is a machine that can learn, think and apply logic to a problem.

**Where AI is used today (domains):**

1. E-commerce: recommendations, search, fraud checks
2. Education: personalised learning, auto-grading, tutoring
3. Transportation, logistics and supply chain: route planning, demand forecasting
4. Medical: scan analysis, diagnosis support, drug discovery

## 2. AI vs ML vs DL vs Gen AI

These four terms are **nested**, like Russian dolls. Each one is a smaller, more specialised part of the one before it.

![AI contains ML, which contains DL, which contains Gen AI](assets/genai-ai-ml-dl-genai.svg "640x360")

| Term | Meaning | Simple example |
|---|---|---|
| **AI** (superset) | Any technique that makes a machine act intelligently, including plain rules | A chess program with hand-written rules |
| **ML** | AI that *learns patterns from data* instead of following rules | Predicting house prices from past sales |
| **DL** | ML that uses *neural networks with many layers* | Recognising faces in photos |
| **Gen AI** | DL that *creates new content* (text, images, audio, video) | ChatGPT, Claude, Midjourney |

> [!NOTE]
> "Superset" means AI is the biggest circle. Every Gen AI model is a DL model, every DL model is an ML model, and every ML model is AI. The reverse is not true.

## 3. The history, decade by decade

![Timeline of AI from the 1950s to today](assets/genai-timeline.svg "640x420")

### 3.1 1950 to 1960: rules and the perceptron

**People:** Alan Turing, John McCarthy, Marvin Minsky.

1. **Rule-based systems.** A human writes every condition by hand: `if temperature > 38 then "fever"`. The machine only follows the rules it was given. It cannot learn and it breaks on anything the author did not think of.
2. **The perceptron.** The first model that tried to copy a *human neuron*.

A biological neuron takes signals in, adds them up, and fires if the total is strong enough. A perceptron does the same with numbers:

![A perceptron with inputs, weights, a weighted sum, an activation function and an output](assets/genai-perceptron.svg "640x280")

- **Inputs** `x1, x2 ... xn`: the data.
- **Weights** `w1, w2 ... wn`: how important each input is. **Learning means finding good weights.**
- **Weighted sum** `Σ`: `w1·x1 + w2·x2 + ... + wn·xn`.
- **Activation function**: decides what to output from that sum (for example, yes or no).
- **Output** `ŷ`: the prediction.

Stack many perceptrons in layers and you get a **neural network** (also called an **ANN**, Artificial Neural Network): an input layer, hidden layers and an output layer. Training a network is an **optimisation** problem: adjust the weights until the error is as small as possible.

> [!NOTE]
> The perceptron itself was built by Frank Rosenblatt in 1958. The three names in the lecture are the founders of the AI field as a whole.

### 3.2 1960 to 1970: expert systems

An **expert system** is an *advanced rule-based system* that tries to copy a human expert, such as a doctor.

```text
Decision tree (rules)  ->  Knowledge base  ->  Semantic search
```

- **Decision tree:** the rules, as a tree of yes/no questions.
- **Knowledge base:** a store of facts written down by human experts.
- **Semantic search:** finding the facts that match the *meaning* of a question, not only the exact words.

**The wall:** every rule and fact still had to be written by hand. It was expensive, slow and impossible to keep complete.

### 3.3 1970 to 1980: Machine Learning is born

The idea changes from "tell the machine the rules" to **"show the machine examples and let it find the rules"**.

**ML = Machine + Learning.** Early ML worked on **structured data**: tables with rows and columns.

**Types of learning:**

| Type | Data has a target (answer) column? | Goal | Sub-types |
|---|---|---|---|
| **Supervised** | Yes | Learn to predict the answer | **Regression** (numeric target, e.g. price) and **Classification** (category target, e.g. spam / not spam) |
| **Unsupervised** | No | Find structure by itself | **Clustering** (group similar rows) |

**Maths you need underneath (applied mathematics):**

1. Linear algebra
2. Calculus
3. Probability
4. Statistics

**Classic ML algorithms** (the maths is from about 1900 to 1950):

1. Linear regression
2. KNN (K-Nearest Neighbours)
3. Logistic regression
4. Naive Bayes

Many of these are trained with **gradient descent**, which means "nudge the weights a little in the direction that reduces the error, and repeat".

### 3.4 1980 to 1990: the rebirth of AI

1. **ANN** (the idea is from 1950 to 1960) comes back.
2. **Backpropagation** makes it trainable. It sends the error backwards through the layers so every weight knows how to change. **Geoffrey Hinton** is the best-known name here, often called the *godfather of modern AI*.
3. **RNN (Recurrent Neural Network)** = ANN + a **feedback loop**. The output of one step is fed back in at the next step, so the network has a memory of what it just saw.

**Why RNN?** An ANN is made for tabular data. Text and audio are **sequences**, where order matters. In *"My name is Parth"*, the word "Parth" only makes sense after the words before it. RNNs read a sequence one step at a time.

### 3.5 1990 to 2000: more ML and the first CNNs

New ML and DL algorithms of this decade:

1. **AdaBoost** (boosting)
2. **GB** (Gradient Boosting)
3. **SVM** (Support Vector Machine)
4. **LSTM** (Long Short-Term Memory): an RNN with a better memory
5. **CNN** (Convolutional Neural Network)

**CNN in short:**

- A deep learning algorithm made for **images and patterns** (and video).
- Created by **Yann LeCun**. His CNN, **LeNet**, was trained on the **MNIST** dataset of handwritten digits.
- **CNN = Convolution + Pooling + ANN.** Convolution finds features such as edges, pooling shrinks the image while keeping the important parts, and a normal ANN makes the final decision.

> [!TIP]
> Quick memory aid: **ANN is the basic unit of deep learning.** CNN is an ANN specialised for images. RNN is an ANN specialised for sequences.

### 3.6 2000 to today: the deep learning era

Three things came together: much more **data**, much faster **GPUs**, and better algorithms.

| Year | Milestone | Why it matters |
|---|---|---|
| 2006 | **Deep Belief Network** (Hinton) | Showed that deep networks can be trained, and restarted interest in "deep learning" |
| 2012 | **AlexNet wins ImageNet** | A CNN trained on **GPUs** beat every older method at image recognition |
| 2014 | **GANs** (Ian Goodfellow) | The first strong way to *generate* images |
| 2014 | **Encoder-Decoder** (sequence to sequence) | Let networks turn one sequence (French) into another (English) |
| 2016 | **AlphaGo** (DeepMind) | A deep learning system beat a world champion at Go |
| 2017 | **Transformer** ("Attention Is All You Need") | The architecture behind almost every modern LLM |
| 2018 | **ULMFiT**, then **GPT-1** and **BERT** | Pre-train a big model once, then fine-tune it for tasks |
| 2019 onwards | **GPT-2, GPT-3, GPT-4 ...** | Large Language Models and today's Gen AI |

> [!WARNING]
> **Dates corrected from the lecture notes.** The handwritten notes list the Transformer as 2018, GPT as 2019 and BERT as 2019/2020, and one GAN date reads 2019. The dates in the table are the published ones: Transformer 2017, GPT-1 and BERT 2018, GANs 2014. The *order* of events in the lecture is correct.

## 4. Classical AI vs Modern AI

| | **Classical AI** | **Modern AI** (ML and DL) |
|---|---|---|
| Based on | **Rules** a human decided | **Algorithms** and mathematics |
| Who defines the logic? | A human, by hand | The model, learned from data |
| Maths used | Mostly logic | Linear algebra, probability, statistics, calculus |
| Handles new situations? | Poorly | Better, as long as the data was good |
| Examples | Rule-based systems, expert systems | Linear regression, CNN, RNN, Transformers |

## 5. Discriminative AI vs Generative AI

Modern AI has two sides.

![Discriminative models predict a label while generative models create new content](assets/genai-discriminative-vs-generative.svg "640x330")

### 5.1 Discriminative models

A discriminative model **separates or predicts**. It takes an input and gives a label or number.

- **Examples:** Linear Regression, LSTM, CNN (such as VGG: Visual Geometry Group).
- **Linear regression:** house features in, **price** out (supervised, regression).
- **Logistic regression / classifier:** is this email spam, **yes or no**?
- **CNN:** is this photo a **cat or a dog**?
- **LSTM:** is this tweet positive or negative?

**Limits:**

1. It does **one specific task**.
2. It works with **limited data** and **specific data**. A model trained on house prices **cannot** price a bike or a diamond. You need a new model and new data for each.

### 5.2 Generative models

A generative model **creates new content**. Its input and output can be text, image, audio or video.

1. Trained on **huge data**.
2. Uses a **general method**, not one tailored to a single task.
3. Learns with **supervised and unsupervised** training.

### 5.3 Homogeneous vs heterogeneous tasks

| Kind | Meaning | Examples |
|---|---|---|
| **Homogeneous** | Input and output are the **same type** | Image to image, text to text |
| **Heterogeneous** | Input and output are **different types** | Image to text (captioning), text to image (DALL·E, Midjourney) |

> [!NOTE]
> The notes also mention the **Markov model**: a *probability-based* method that predicts the next item from the current state. It is an early idea of generating sequences, and it is the ancestor of "predict the next word".

## 6. The building blocks of Gen AI

The first generation of Gen AI used these:

1. **GANs** (Generative Adversarial Networks), used for deepfake photo and video.
2. **Autoencoders**, and the **Variational Autoencoder (VAE)**.
3. Later, **Diffusion models** and **Transformers**.

### 6.1 Which network for which data

| Network | Made for | Example task |
|---|---|---|
| **ANN** | **Tabular** data | Predicting house prices |
| **CNN** | **Images** and video (visual / vision models) | Face recognition, object detection |
| **RNN / LSTM / GRU** | **Sequences** (text, audio) | Text prediction, speech recognition |

**Vision tasks** (CNN family): image classification (**VGG, ResNet, Inception**), object detection (**YOLO, SSD, R-CNN**), segmentation (**Mask R-CNN, U-Net**).

**NLP tasks** (Natural Language Processing, text and audio): text classification, text generation, chatbots (conversational AI), text summarisation, and question answering.

RNN-family models needed a **memory unit** (LSTM, GRU) to handle long text. Even so, they read one word at a time, so they were slow to train and forgot the start of long texts.

### 6.2 GAN: two networks in a game

GANs were introduced by **Ian Goodfellow in 2014**. They generate new data (images, audio, text) that **looks real**.

![A generator makes fake images and a discriminator judges real versus fake, giving feedback to the generator](assets/genai-gan.svg "640x300")

| Network | Role |
|---|---|
| **Generator** | Creates fake data (for example fake images) from random noise |
| **Discriminator** | Tries to tell whether the data is **real or fake** |

They **compete like a game**. The discriminator gets better at spotting fakes, so the generator is forced to make better fakes, until the fakes are almost impossible to tell from real. Both are ANNs.

**Weakness:** training is unstable, and GANs suit *homogeneous* tasks only.

### 6.3 Diffusion models

Diffusion models create new data (images, audio, even video) by **starting with random noise and gradually turning it into something meaningful**.

![Forward diffusion adds noise to an image, reverse diffusion removes it](assets/genai-diffusion.svg "640x280")

There are two processes:

1. **Forward diffusion:** during training, real data is slowly **corrupted with noise** until only noise is left.
2. **Reverse diffusion:** the model **learns to undo this step by step**. To generate something new, it starts from pure noise and applies the reverse steps.

By learning to reverse the noise, the model learns how to generate high-quality samples from scratch. This is the idea behind modern image generators such as Stable Diffusion.

## 7. Everything changed: the Transformer

Before the Transformer, each data type had its own model:

- **Vision** used a **CNN**.
- **Text** used an **RNN / LSTM**.

The path to the Transformer was:

![RNN to LSTM to Encoder-Decoder to Attention to Transformer to LLM](assets/genai-path-to-transformer.svg "640x260")

**RNN, then LSTM, then Encoder-Decoder, then Attention, then Transformer.**

The Transformer can handle **both language and vision** with one architecture. That is why it is described as: *"everything we can do, we can do with a Transformer."* It also handles **heterogeneous** tasks (text to image, image to text) that GANs could not.

## 8. Large Language Models (LLMs)

A **Large Language Model** is an AI model built on the Transformer architecture and trained on a huge amount of text. At its simplest:

```text
text  ->  [ LLM ]  ->  text
```

- **Examples:** GPT-4, Claude, Gemini, BERT, Jurassic.
- Language plus vision versions exist (**large vision-language models**), so a model can read an image or make one.
- **LLM-based architecture built on a Transformer = what we call Gen AI today.**

## Key takeaways

1. **AI ⊃ ML ⊃ DL ⊃ Gen AI.** Each is a more specialised part of the one before it.
2. **Classical AI** follows human-written rules. **Modern AI** learns from data using mathematics.
3. The perceptron copies a neuron: **inputs × weights, summed, then an activation function.** Learning means finding good weights.
4. **ANN** is for tables, **CNN** for images, **RNN/LSTM** for sequences. The **Transformer** replaced them as the general tool.
5. **Discriminative** models predict a label for one task. **Generative** models create new content from huge data.
6. **GAN** = generator vs discriminator. **Diffusion** = learn to remove noise.
7. **LLM = Transformer-based language model**, and it is the core of Gen AI today.

## Quick revision questions

1. Why is AI called the "superset" of ML, DL and Gen AI?
2. What is the difference between a rule-based system and a machine learning model?
3. What are the three parts of a perceptron, besides its inputs?
4. Why were RNNs invented, and what problem did they still have?
5. Give one example each of a discriminative task and a generative task.
6. What is the difference between a homogeneous and a heterogeneous task? Give two examples of each.
7. In a GAN, what does the discriminator do, and why does it make the generator better?
8. Explain forward and reverse diffusion in two sentences.
9. Why did the Transformer replace CNNs and RNNs as the general-purpose architecture?

## Resources

See the [Gen AI resources page](/resources/gen-ai-engineer) for books, papers and courses. For this lecture in particular:

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762), the original Transformer paper.
- [Generative Adversarial Networks](https://arxiv.org/abs/1406.2661), the original GAN paper.
- [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/), the best visual explanation of Transformers.
- [3Blue1Brown: Neural networks](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi), the maths of neural networks made visual.
