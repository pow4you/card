---
title: Tune Sweep
summary: A small, no-nonsense music player for iOS in SwiftUI, my first Swift project. Long-term it should pull whole playlists into a local library.
icon: ph:music-notes
role: Author
year: 2026
category: app
status: wip
tags: [Swift, SwiftUI, SwiftData, AVFoundation, MediaPlayer, iOS]
links:
  repo: https://github.com/pow4you/tune-sweep
order: 7
---

The player works with a bundled test song. The plan is to add a local library, and eventually download playlists from Bandcamp and SoundCloud through yt-dlp running on the device via PythonKit.

![Tune Sweep player screen](/assets/images/projects/tune-sweep/player.webp "The player screen with the mock song")

The architecture is deliberately simple. Views stay dumb, and one `PlayerModel` owns the `AVPlayer`, so the UI and the lock-screen controls call exactly the same functions. Songs store a *relative* file name and resolve it when they play, because an app container's absolute path can change between launches.

## 2026-10-29 · From blank project to working player

Designed the player page and split it into views. A mock song sets up playback, then come play/pause, ±5 s skip, restart and a scrubbing slider. Moved all playback logic out of the views into the model, and wrote the README.

## 2026-10-30 · Media stack

Added lock-screen and Control Center controls, background playback, and groundwork for importing files.
