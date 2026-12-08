---
title: Receipt scanner
summary: A progressive web app that reads receipts entirely on the device. Edge detection, OCR and LLM extraction all run locally in the browser, so nothing is uploaded.
icon: ph:receipt
role: Author
year: 2025 – now
category: app
status: active
tags: [Nuxt, Vue, TypeScript, PWA, OpenCV.js, ONNX, PaddleOCR, WebLLM]
# links:
#   repo: https://github.com/pow4you/…      # add once the repo is public
#   showcase: https://…                     # live demo, if there is one
order: 5
---

Receipt apps usually send a photo of your purchases to a server. This one doesn't need a server. It's an installable web app, and the whole pipeline runs in the browser:

1. **Find the receipt:** edge detection with OpenCV.js
2. **Read it:** OCR with PaddleOCR models, run through ONNX
3. **Understand it:** a local language model (WebLLM) turns the raw text into structured data

The interesting constraint is that all of it has to fit in a browser tab on a phone.

### How it got here

It took several versions, moving between Python and the browser:

1. **Prototypes in Python.** The first versions were Python prototypes.
2. **A promise wrapper for OpenCV.js.** To bring the image processing into the browser, I wrote my own promise-based wrapper around OpenCV.js.
3. **Back to Python for the preprocessing.** I worked out the best preprocessing pipeline in Python, then backported it to the JavaScript wrapper.
4. **DocAligner.** Then I found DocsaidLab's [DocAligner](https://github.com/DocsaidLab/DocAligner), a model that finds the four corners of a document in a photo, and knew I wanted to rebuild the scanner around it. Getting it into the browser came first and became its own project: [DocAlignerJS](/projects/#docalignerjs).
