---
title: polyvec
summary: "Line-drawing vectorization with PolyVector fields: an image goes in, strokes come out. A clean Python API around two research codebases, shipped as prebuilt wheels."
icon: ph:pen-nib
role: Author
year: 2026
category: library
status: active
tags: [Python, C++, CMake, vcpkg, Wheels, PyTorch, GitHub Actions, Computer vision]
links:
  repo: https://github.com/pow4you/PolyVector-api
  dist:
    - https://pypi.org/project/polyvec/
    - https://github.com/pow4you/PolyVector-api/releases
order: 2
hot: 3
---

`polyvec` wraps the reference implementations of two papers:

- Bessmeltsev & Solomon, *Vectorization of Line Drawings via PolyVector Fields* (TOG 2019)
- Puhachov, Neveu, Chien & Bessmeltsev, *Keypoint-Driven Line Drawing Vectorization via PolyVector Flow* (SIGGRAPH Asia 2021)

It doesn't re-implement them. It hides everything those research codebases expect you to do by hand: compiling, temp files, `.pts` files, shell scripts, SVG parsing.

```python
import polyvec

drawing = polyvec.vectorize("sketch.png", method="flow")
drawing.save("sketch.svg")
```

The binary wheels contain both C++ programs compiled as an extension module, so users need no compiler and no Docker. It has a sister project, [inksight](#inksight), with the same API shape.

## 2026-11-15 · Start

Moved the package to a `src` layout and documented the model, where code overlaps with upstream, and platform support.

## 2026-11-17 · Native backends in-process

The C++ backends now run in-process from prebuilt wheels, and a text-aware tracing method handles drawings that contain words. Getting upstream code to build on Clang and MSVC took patches for narrowing brace-inits and the `and` operator spelling. CI now builds a vcpkg cache with a pinned baseline.

## 2026-11-18 · An upstream use-after-free

Curve selection in PolyVector Flow gave different results depending on heap layout. The cause was an iterator used after its element had been erased. I fixed it in polyvec and sent the fix upstream as a [pull request](https://github.com/ivanpuhachov/line-drawing-vectorization-polyvector-flow/pull/11).

## 2026-11-19 · v0.1.0

CI tests the oldest and newest supported Python by default. Pushing a version tag builds and tests every wheel and publishes them as a GitHub Release.

## 2026-11-22 · On PyPI

GitHub Releases now upload to PyPI through trusted publishing, and `pip install polyvec` works.
