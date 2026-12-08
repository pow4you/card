---
title: PawPassport
summary: A blockchain-backed register for pet health records, with an NFC reader built into the website. A three-semester team project during my BSc, now being rebuilt as a tap-to-read pet ID.
icon: lucide:paw-print
role: NFC reader in the team project at FH Technikum Wien · solo revival since 2026
year: 2022 – 2024, 2026 – now
category: [app, coursework]
status: active
tags: [React, Web3, Blockchain, NFC, Teamwork, Nuxt, Vue, TypeScript]
links:
  showcase: https://www.pawpassport.org
order: 9
---

PawPassport set out to be a universal passport for pets. Health data lives in a blockchain register, and the website reads a pet's NFC tag directly in the browser.

We built it as a team over three semesters, in two-week sprints with Scrum and Kanban. My part was the NFC reader: getting the website to talk to the tag directly, without a separate app.

## 2023-06-26 · Reading the tag in the browser

The website reads a pet's NFC tag itself through Web NFC, pulls the NDEF records off it and parses the data stored there. The frontend deployed to Vercel, and every feature branch got its own preview build.

## 2023-10-17 · Wallet connection

I connected the frontend to users' wallets through WalletConnect and wagmi, with Redux for app state, and set up the React build pipeline. A month later the minting page ran on the new setup too.

## 2023-12-19 · Test network and sorting

The team moved the contract to the Sepolia test network, and I added filtering and sorting to the list of animals.

## 2024-01 · Breeding records

The team added mating, pregnancy and birth records. My parts were confirming a pregnancy, recording a birth, the bug fixes that followed, and tooltips that work on touch screens.

## 2024-03-08 · Landing page

Released the project's landing page, built in Nuxt around a 3D paw ring.

## 2026-11-30 · Revival: a new idea

I'm bringing PawPassport back on my own, rewritten from scratch. The old version was a ledger of diseases that owners reported themselves, so a record proved nothing, and it mostly served breeders. The new one is a tap-to-read ID for pets, built on three ideas:

- **Found me.** A tag on the collar opens the pet's page on any phone, with no app and no wallet. The finder can message the owner without ever seeing their phone number or address.
- **Ownership and handover.** The passport is a token the owner holds. An adoption or rehoming is a transfer, and the chain from shelter to foster to family stays visible.
- **Stamps.** Vets, shelters and trainers sign records such as "rabies vaccination valid until 2027-05". Owners show one link instead of a folder of paper.

Phase 0 laid the groundwork: Nuxt 4 with strict TypeScript, ESLint, Vitest component tests, Playwright smoke tests and CI, plus a Hardhat 3 project for the contracts. The landing page got a "Passport office" redesign (paper, ink, passport blue, stamp red), and a generated low-poly paw cut the 3D model from 1.7 MB to 115 KB. A written plan splits the rest into eight phases.

## 2026-11-30 · Phase 1: UI kit

The interaction ideas from my old React frontend, rebuilt as Vue components in the new style:

- a passport card whose machine-readable zone is generated from the pet's data, with real ICAO check digits
- the radial quick-action menu, and the draggable graph of cards joined by curves, which will show a pet's journey between homes
- toasts, confirm dialogs, a select and a mobile menu

New pieces: a passport booklet, a share sheet, and "pencil vs. ink" fields that look pencilled until a vet's stamp confirms them. Every component has a test, 51 unit and component tests in all, plus 14 Playwright smoke tests on desktop and mobile.
