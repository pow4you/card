---
title: Quantum annealing factorization
card_title: Quantum annealing factorization
summary: Integer factorization on a quantum annealer. I made a Chinese research codebase usable in English, then built a proof of concept that factors any integer input.
icon: ph:atom
role: Translation, modernisation, proof of concept
year: 2023 – 2024
category: research
status: finished
tags: [Python, D-Wave Ocean, Quantum annealing, QUBO, Cryptography]
links:
  repo:
    - https://github.com/pow4you/IFP_QC
    - https://github.com/pow4you/qa_if
order: 8
---

While researching what quantum annealers are good and bad at, I came across [yanarc/IFP_QC](https://github.com/yanarc/IFP_QC): a prime factorization algorithm for hybrid quantum-classical optimisers. It appears to accompany *Research on Quantum Annealing Integer Factorization Based on Different Columns* (Wang, Yang & Zhang, Frontiers in Physics, 2022).

The code and comments were in Chinese, and parts depended on deprecated libraries. My fork:

- translates it to English
- updates the deprecated D-Wave and scientific Python dependencies
- makes the resulting data easier to manage and read

On top of that, [qa_if](https://github.com/pow4you/qa_if) is a proof-of-concept script that factors *any* integer you give it on a quantum annealer, rather than only the fixed examples.

## 2023-12-26 · Fork and proof of concept

Forked the original repository, started the translation, and set up qa_if as a separate proof of concept.
