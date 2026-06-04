# Transcript Proof Lab

Transcript Proof Lab is a transcript scanning and blockchain proof MVP for Philippine schools. A registrar uploads official transcript data to Stellar, the system scans later transcript copies, and verifiers can detect changed grades, altered GPA, fake school names, and backdated records.

## Core Idea

The school anchors a transcript record with student name, school, program, GPA, transcript date, graduation status, grade hash, and transcript hash. When a student sends a transcript to an employer or university, the verifier scans the document and compares the extracted values against the Stellar proof.

The MVP intentionally includes the contract alias and transcript issue date in the scan result so tampered files can be compared against the original record.

## Features

- Next.js transcript verification console
- Soroban contract for transcript upload, comparison, consent, and grade appeal
- Transcript scanner service module
- API route for scan-to-proof verification
- Tamper mismatch demo record
- Batch admissions review workflow
- ZK-ready consent and non-disclosure design notes

## Project Structure

```text
app/
  api/transcript/scan/route.ts    Transcript text scanner endpoint
  api/payments/quote/route.ts     Paid verification quote
  api/stellar/ledger/route.ts     Stellar testnet ledger status
  api/verify/route.ts             Local hash verifier
components/
  MvpConsole.tsx                  Verification workspace
contracts/
  TranscriptIntegrity/            Soroban transcript contract
data/
  project.ts                      Demo records and product configuration
transcript-scanner/
  transcript-parser.ts            Transcript extraction logic
lib/
  stellar.ts, credential.ts, standards.ts, zk.ts
```

## Stellar Details

- Network: Stellar testnet
- RPC: `https://soroban-testnet.stellar.org`
- Contract module: `TranscriptIntegrity`
- Local contract alias: `CTRANS-HASH-32`
- Asset rails: XLM for fees, USDC SAC for paid batch verification
- Required deployment variable: `NEXT_PUBLIC_STELLAR_CONTRACT_ID`

The repository contains the contract source. Deploy it to testnet, then update `.env.local` with the real contract ID.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Create `.env.local`:

```bash
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_STELLAR_CONTRACT_ID=your_deployed_contract_id
```

## Soroban Contract

```bash
cd contracts/TranscriptIntegrity
cargo test
```

Important functions:

- `upload_transcript`
- `get_transcript`
- `compare_transcript`
- `open_grade_appeal`
- `grant_consent`

## Scan API Example

```bash
POST /api/transcript/scan
```

Body:

```json
{
  "text": "Student: Carlo M. Mendoza\nSchool: Mapua University\nProgram: BSIT\nGPA: 1.73\nDate: 2026-05-20\nCourse: CS101"
}
```

## Track

Social impact and education integrity.

## Team

RealliveNase
