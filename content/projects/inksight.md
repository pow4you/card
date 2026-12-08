---
title: inksight
summary: "Handwriting to pen strokes: a small Python API around Google Research's InkSight model, with the model bundled and GPU runners for NVIDIA and AMD."
icon: ph:signature
role: Author
year: 2026
category: library
status: active
license: Apache-2.0
tags: [Python, TensorFlow, Docker, CUDA, ROCm, OCR]
links:
  repo: https://github.com/pow4you/InkSight-api
  dist: https://github.com/pow4you/InkSight-api/releases
order: 3
hot: 4
---

`inksight` wraps the model Google Research released with *InkSight: Offline-to-Online Handwriting Conversion by Teaching Vision-Language Models to Read and Write* (Mitrevski et al., TMLR 2025).

It hides everything the official notebook expects you to do by hand: downloading and unzipping the checkpoint, TensorFlow setup, padding word crops, prompts, token decoding, mapping strokes back, and finding the words on a page.

```python
import inksight

drawing = inksight.vectorize("page.png", method="page")
drawing.text            # what the model read
drawing.save("page.svg")
```

The API matches [polyvec](#polyvec): `vectorize()`, `VectorDrawing`, a `Vectorizer` hierarchy with a registry, and runners for "here" and "in Docker".

## 2026-11-14 · Start

First version of the wrapper.

## 2026-11-17 · Model in the package

The 692 MB checkpoint ships with the package, xz-compressed and split into parts small enough for GitHub.

## 2026-11-21 · Making it fast

A full day of speed work:

- run the model on an NVIDIA GPU through Docker
- keep one container serving the model, and batch several pages per call
- group words by expected length and pad GPU batches to fixed shapes
- pin cuDNN 9.3 so older Pascal GPUs work
- run on an AMD GPU through ROCm in WSL, then fix what a real diagram broke

I recorded the measured CPU and GPU timings in the README, and made the package work as an installed wheel. Released v0.2.0.
