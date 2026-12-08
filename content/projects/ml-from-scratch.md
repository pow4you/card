---
title: ML from scratch
summary: A hands-on course in data science, neural networks and applied ML. I designed it together with Claude, Claude wrote the exercises, and I do them, building each piece myself before using the library version.
icon: ph:brain
role: Learner (and co-designer)
year: 2026
category: learning
status: learning
tags: [Python, NumPy, PyTorch, pytest]
links:
  repo: https://github.com/pow4you/ML-from-scratch
order: 12
---

The repo deliberately has no finished solutions. Each exercise has a short primer, guided steps, one challenge step with no recipe, and tests wherever there's a well-defined right answer (gradients, shapes).

- **Module 1, data science:** meeting, cleaning and plotting a messy housing dataset, then splits, baselines and linear regression by hand
- **Module 2, neural nets:** one neuron, losses and activations, autograd from scratch, an MLP in NumPy, a training-parameters lab
- **Module 3, applied ML:** k-NN and trees, PyTorch, honest evaluation, convolutions, and a capstone project

The rule I hold myself to: an exercise is finished when I can answer its "Can you explain it?" questions out loud.

## 2026-11-19 · Course set up

3 modules, 15 exercises and a capstone.

## 2026-11-24 · First two exercises

My work lives on the [`exercise-1` branch](https://github.com/pow4you/ML-from-scratch/tree/exercise-1), so `main` stays free of solutions.

- **Meet your data.** Before changing anything, I wrote down nine kinds of problems in the housing table: missing sizes, build years and prices, numbers loaded as text because of stray symbols, a 9999 m² flat, build years up to 2124, neighbourhood names that differ only in case or spaces, two date formats, a balcony flag spelled eight ways, and duplicate rows and IDs.
- **Cleaning.** `clean()` works through that list: it normalises names, maps every balcony spelling to a boolean, pulls prices out of messy strings, parses both date formats, blanks out impossible sizes and years and fills them with the median, and drops duplicate rows. One test still assumed the current year was 2024, so I moved its cut-off for build years to 2026.
