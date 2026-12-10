---
title: Convolutional Neural Network (CNN)
summary: A deep learning network made for images and patterns, which finds features with convolution and shrinks them with pooling.
resources:
  - title: Convolutional networks (Stanford CS231n)
    url: https://cs231n.github.io/convolutional-networks/
  - title: What are convolutional neural networks? (IBM)
    url: https://www.ibm.com/think/topics/convolutional-neural-networks
updated: 2026-12-09
---

A **CNN** is a deep learning algorithm mainly used for **image and pattern recognition**. Yann LeCun created it, and his **LeNet** model read handwritten digits from the **MNIST** dataset.

**CNN = Convolution + Pooling + ANN**

1. **Convolution:** small filters slide over the image and detect features such as edges, then shapes.
2. **Pooling:** shrinks the result while keeping the important parts.
3. **ANN:** a normal neural network at the end makes the final decision (for example cat or dog).

**Famous CNNs:** VGG, ResNet and Inception for classification; YOLO, SSD and R-CNN for object detection.

**Milestone:** in 2012 AlexNet, a CNN trained on GPUs, won the ImageNet competition and started the modern deep learning era.
