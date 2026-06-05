---
name: StellarX Submission
about: Submit Transcript Proof Lab for judging
title: "Team #__ - Transcript Proof Lab"
labels: submission
assignees: ""
---

## Project Name
Transcript Proof Lab

## One-Line Description
A Stellar-backed transcript scanning system that detects tampered grades, GPA, school names, graduation status, and transcript dates.

## Track
Track 5 Social Impact

## Problem It Solves
Transcript fraud is common because students can edit PDF files, inflate grades, change school names, or backdate academic records. Receiving universities and employers often cannot verify transcripts quickly enough to prevent fraud. This project gives schools a way to anchor official transcript details on Stellar and gives verifiers a scan-to-proof workflow for checking authenticity in seconds.

## How It Uses Stellar
The MVP uses Stellar testnet and a Soroban contract named `TranscriptIntegrity`. Schools upload official transcript data including student name, school name, program, GPA, transcript date, graduation status, grade hash, transcript hash, and contract alias. The verifier scans a submitted transcript, extracts the visible academic fields, recomputes the hash input, and compares it against the Stellar proof through the contract method `compare_transcript`. The app also includes consent handling, a grade appeal lane, Stellar RPC status checks, and an x402-style paid batch verification quote endpoint.

## GitHub Repository
https://github.com/RealliveNase/Transcript-Verification-

## Network & Deployment
- Network: testnet
- Live app URL (if any): runs locally — see README
- Contract IDs / asset issuers (if any): Contract source included in `contracts/TranscriptIntegrity`; deploy to Stellar testnet and set `NEXT_PUBLIC_STELLAR_CONTRACT_ID`. Asset rail prepared for XLM and testnet USDC SAC.

## Team
- RealliveNase — @RealliveNase

## Novelty Note (optional, for bonus points)
The project goes beyond storing a document hash. It models the real transcript workflow: school upload, scanner extraction, student delivery, contract address display, issue date display, tamper comparison, and school-controlled appeals for disputed grades.

## Anything Else
Current limitation: the scanner is an MVP text parser, not a production OCR engine. Next step is PDF/OCR ingestion, registrar bulk upload, and signed student transcript delivery through wallet-based consent envelopes.
