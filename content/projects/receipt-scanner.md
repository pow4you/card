---
title: Receipt scanner
summary: A progressive web app that reads receipts entirely on the device. Edge detection, OCR and LLM extraction all run locally in the browser, so nothing is uploaded.
icon: ph:receipt
role: Author
year: 2025 – now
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
