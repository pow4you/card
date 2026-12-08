---
title: DocAlignerJS
summary: Document corner detection on the device, in the browser. A JavaScript port of DocAligner on ONNX Runtime Web that matches the Python package to within 0.01 px.
icon: ph:frame-corners
role: Author
year: 2026
category: library
status: active
license: Apache-2.0
tags: [JavaScript, ONNX Runtime Web, WebGPU, WebAssembly, Web Workers, Computer vision, TypeScript types]
links:
  repo: https://github.com/pow4you/DocAlignerJS
  showcase: https://docalignerjs.vercel.app/
hot: 1
order: 4
---

[DocAligner](https://github.com/DocsaidLab/DocAligner) finds the four corners of a document in a photo, so the page can be flattened. The original is a Python package. This port runs the same ONNX models in the browser, on WebGPU or WebAssembly, so images never leave the page.

```js
const aligner = await DocAligner.create({ model: 'lcnet100' });
const { corners, found } = await aligner.detect(file);
if (found) canvas.getContext('2d').putImageData(await aligner.warp(file, corners), 0, 0);
```

- **No OpenCV.** Pre- and post-processing are rewritten in plain JavaScript, including OpenCV's fixed-point bilinear resize, reproduced bit for bit.
- **Proven parity.** A browser test checks every stage against the real Python package: 224 checks per backend, with end-to-end corners within 0.0075 px.
- **Small downloads.** Half-size fp16 copies of the weights still compute in float32, so the default model is a 2.4 MB download and corners move by at most 0.23 px.
- **Fast enough for a camera.** Inference with the default model takes about 12 ms on WebGPU on a desktop. A Web Worker version keeps the page responsive.
- **Typed.** Plain JavaScript with no build step, plus full TypeScript declarations.

## 2026-11-28 · First public version

The library, a demo page (open an image or use the camera, drag corners, flatten and download), and the parity test against Python.
