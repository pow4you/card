---
# ── Card + window header ───────────────────────────────────────────────
title: radiodish
summary: Message passing between Python processes with no broker, no config files and no wiring. Nodes find each other on their own, on one machine or across a LAN.
icon: ph:broadcast
role: Author & maintainer
year: 2026 – now
category: library
status: active
license: MIT
tags: [Python, asyncio, UDP, ZeroMQ RFC 48, Actor model, uv, GitHub Actions]
links:
  repo: https://github.com/pow4you/radiodish
  dist:
    - https://pypi.org/project/radiodish/
    - https://pypi.org/project/radiodish-actor/
  showcase: https://github.com/pow4you/radish-termo-example
spotlight: true
order: 1
hot: 2
---

radiodish is an async, pure-Python implementation of ZeroMQ's [RADIO-DISH pattern](https://rfc.zeromq.org/spec/48/) over plain UDP. On top of the spec it adds automatic ports, peer discovery and autowiring. You start a node, tell it which *groups* it cares about, and it finds the other nodes by itself.

The repo ships two packages that are developed together but stand alone:

- **`radiodish`**: the messaging layer. Standard library only, no libzmq or pyzmq.
- **`radiodish-actor`**: an Erlang-flavoured actor layer on top. You expose methods, call them by name, and discovery does the rest.

```python
class Greeter(Actor):
    @expose()
    async def ping(self, payload):
        return {"pong": payload}

greeter = await Greeter().register()
caller = await Caller().register()
await caller.call("ping", {"seq": 1}, timeout=2.0)   # {'pong': {'seq': 1}}
```

Put the two actors in separate processes or on separate machines and the code stays the same. The trade-offs (at-least-once delivery, no built-in "method not found") are written down in the docs instead of hidden.

## 2026-08-15 · First version

Started the project as a from-scratch RADIO-DISH implementation over stdlib UDP.

## 2026-11-05 · A complete rework

Rewrote the project from the ground up, then got it ready to ship: flattened the package layout, added licensing info, and cleaned up the build configuration.

## 2026-11-06 · 1.0.0 on PyPI

Published `radiodish` and `radiodish-actor` 1.0.0 to PyPI.

## 2026-11-07 · A real app on top: thermo

Built [radish-termo-example](https://github.com/pow4you/radish-termo-example) to see if the design holds up outside unit tests: a room-temperature mesh with sensors, a forecaster and a curses dashboard. No broker, no config, no addresses. Late joiners get a replay of recent readings, errors cross the wire, and two forecasters racing each other doesn't crash anything.

## 2026-11-09 · Concurrency bugs, found and fixed

Fixed a lost wake-up in `DishSocket.recv()` and made closed sockets fail loudly. I replaced a home-made sentinel with `asyncio.Queue.shutdown()`, which meant raising the minimum Python version to 3.13. I also switched the package READMEs to absolute links so they render properly on PyPI.

## 2026-11-10 · CI

Added GitHub Actions: the test suite and both package builds run on every push and pull request. Publishing a GitHub release triggers the PyPI upload through trusted publishing.
