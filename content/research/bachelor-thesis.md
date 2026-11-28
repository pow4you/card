---
title: Software development for upgrading astronomical telescopes and optomechanical mounts for QKD
card_title: Bachelor thesis · QKD ground station software
kind: Bachelor thesis
summary: Two pieces of software that help an optical ground station for quantum key distribution run on its own. A spiral scan finds the partner station's laser, and a real-time measurement tracks atmospheric turbulence.
icon: ph:crosshair
authors:
  - name: Lea Zeilinger
    me: true
venue: FH Technikum Wien · BSc Computer Science
year: 2024
grade: Grade 1 (Sehr gut)
language: English
tags: [Python, C++, Qt, PyQt5, libximc, Multithreading, Computer vision, QKD, Free-space optics, Valgrind]
links:
  # Put the PDF at public/papers/bachelor-thesis.pdf and uncomment the next line.
  # That adds a "PDF" button here and on the card, plus an inline viewer.
  # pdf: /papers/bachelor-thesis.pdf
bibtex: |
  @thesis{zeilinger2024qkd,
    author = {Lea Zeilinger},
    title  = {Software development for upgrading astronomical telescopes and optomechanical mounts for {QKD}},
    school = {FH Technikum Wien},
    type   = {Bachelor's thesis},
    year   = {2024}
  }
order: 1
---

Quantum key distribution between satellites and ground stations runs over free-space optical links. To run such a ground station autonomously, off-the-shelf telescopes and optomechanical mounts need extra software. I wrote this thesis during an embedded software internship at qtlabs (Quantum Technology Laboratories) in Vienna. It answers two concrete needs of their ground station.

The finished image-processing pipeline finds the beam's hotspot at typically 1,000–5,000 frames per second (up to about 9,000). That is accurate enough to set up, correct and hold a 14 km free-space quantum link. It was delivered as a working system to the University of Barcelona.

> Can computer vision software that fits Gaussian curves to image points improve the efficiency and precision of optical ground stations for QKD, particularly under atmospheric turbulence?

### Part 1: spiral scan

When two stations try to link up, neither knows exactly where the other one's beam is. Like looking for a friend in a crowded park, you start where you think they are and walk outwards in circles.

I built the **Mirror Mount Controller**, a standalone Python package that drives a motorized mirror mount (two stepper motors, 5° tilt per axis) through Standa's `libximc` library, plus a PyQt5 app to operate it:

- a mirror driver built on the *Template* pattern, so other mounts can subclass it, and the *Memento* pattern, so motor calibration can be saved, loaded and shared as files
- a spirals sub-package (Archimedean, logarithmic and more) behind one base class
- a UI built on *MVC*, with automatic, manual and file-based calibration

I checked the result two ways: logged motor positions, and high-frame-rate video of the mirror sweeping a laser across a camera. The mirror follows a clean Archimedean spiral, completes three rotations in 10 seconds as required, and the rotations never cross. The bottleneck was USB 2.0: polling positions too often stalls the controller.

### Part 2: measuring "seeing" in real time

Stars twinkle because the atmosphere bends light a little differently every moment. For an optical link that turbulence decides whether the link holds. I wrote a **multi-threaded C++/Qt application** that measures it live from camera images, using the Fried parameter *r₀*:

1. integrate frames over a user-set interval and normalise them
2. find the spot's centre of gravity, then its variance and standard deviation
3. derive the FWHM (2√(2 ln 2) · σ) and from it *r₀* ≈ 0.98 λ / FWHM

UI, camera, image grabbing, processing, timing and tracking each run in their own thread. A state machine guards transitions with mutexes and atomics. The code follows a functional style based on NASA's *Power of 10* rules for safety-critical software. The app can also choose its own region of interest around the bright pixels, and it emits the spot's position so the mount can track it.

Before trusting it with real images, I validated the maths with a Python model that generates Gaussian spots with controlled position, covariance and intensity.

**Results.** With a 532 nm laser, 1.62 m focal length and 4.8 µm pixels, the app measured *r₀* ≈ 2.91 cm (x) and 2.74 cm (y), in line with published values for comparable setups. In stress tests with Valgrind and htop, over 10 minutes and over 5 days, memory use stayed flat. The only leaks Valgrind reported came from inside Qt.

## 2024-02 · Internship at qtlabs begins

Embedded software internship, with the thesis written alongside the work on the ground station.

## 2024-06 · Graduated

BSc Computer Science with distinction, specialising in quantum security.
