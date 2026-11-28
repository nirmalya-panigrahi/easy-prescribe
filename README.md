# Easy Prescribe — Clinical & Medico-Legal Dual-Document Generator

![Build](https://img.shields.io/badge/build-vite%208-0f766e?style=flat-square)
![React](https://img.shields.io/badge/React-19-0f766e?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0-0f766e?style=flat-square)
![Tests](https://img.shields.io/badge/tests-Vitest%20%2B%20RTL-0f766e?style=flat-square)
![Encryption](https://img.shields.io/badge/archive-AES--256--GCM%20%2B%20SHA--256-1e293b?style=flat-square)
![License](https://img.shields.io/badge/license-Apache--2.0-slate?style=flat-square)

**Easy Prescribe** is a single-entry, dual-output clinical documentation workstation built for Indian OPD clinicians, surgeons, casualty medical officers, and small-to-mid-sized nursing homes.

From a single structured entry, Easy Prescribe generates two synchronized artifacts:
1. **Clinician & Medico-Legal Case Record** — Unambiguous, timestamped (IST/ISO), legally defensive case record capturing risk modifiers, pre-procedure safety checks, mandatory disclosure logs, digital signatures, and a SHA-256 record digest.
2. **Bilingual Patient & Attendant Handout / Informed Consent Sheet** — Side-by-side paired English + regional Indian language (**Hindi**, **Kannada**, **Tamil**, **Marathi**, etc) layout featuring large readable typography, high-contrast red-flag casualty return boxes, and visual Morning / Afternoon / Night + meal-timing dosing schedules.

---

## Core Capabilities

- **Interactive Visual Prescription Pad (`Visual Rx`)**: Structured clinical consultation sheet modeled on visual OPD reasoning pads—Clinic Letterhead, Patient Strip & Chief Concern, Physical Exam Sketch & Differential Branching Tree, Benefit/Risk/Cost/Availability Options Matrix, Disorder Concept Map & Prescribed Regimen (`Rx`), and Clinician Sign-Off. Each section provides compact **Edit** and **Delete** icons (with one-click section restore) and opens a focused modal displaying essential fields up front with collapsible customization panels.
- **Language Selector & Bilingual Patient Support**: Top-bar language selector defaults to **English** and supports **Hindi**, **Kannada**, **Tamil**, and **Marathi** dosing labels, red-flag casualty warnings, and consent disclosures.
- **3 Encounter Modes & 25 Clinical Templates**: Routine OPD Discharge (15 templates), Minor/Major Procedure Informed Consent, and High-Risk Refusal / DAMA / LAMA (10 checklists) with mandatory medico-legal verification checks.
- **Digital Signatures & Physical Audit Capture**: Canvas stylus/touch signature pads (Clinician, Patient/Attendant, Witness) plus photo upload of wet-ink signed physical sheets.
- **Local Encrypted Record Archive**: Zero-backend browser storage encrypted via Web Crypto **AES-256-GCM** with **PBKDF2-SHA256** key derivation and immutable **SHA-256** record digests.
- **Single-Click Screen-Independent A4 PDF Export & Print**: Exports a crisp single-page A4 Visual Prescription PDF using a dedicated fixed-width (`794px`) `VisualRxA4Sheet` layout—ensuring identical multi-column A4 formatting across phones, iPads, and desktops with zero edit/delete controls or bounding boxes.

---

## System Architecture

```mermaid
flowchart LR
    A[VisualRxPad<br/>Edit / Delete Section Controls] --> B[VisualRxZoneModal<br/>Essentials + CollapsibleBox]
    B --> C[useVisualRx & useEncounterDraft]
    D[HeaderNav<br/>Language Dropdown + Export PDF] --> C
    C --> E[validateEncounterForExport<br/>Medico-Legal Verification]
    C --> F[buildDualDocuments<br/>Clinician + Bilingual Output]
    C --> G[VisualRxA4Sheet -> pdfExport]
    B --> H[SignaturePad<br/>Canvas + Wet-Ink Photo]
    H --> C
    F --> I[useEncryptedArchive<br/>PBKDF2 + AES-256-GCM + SHA-256]
    I --> J[(Browser LocalStorage<br/>Ciphertext Only)]
```

---

## Local Setup & Commands

### Prerequisites
- Node.js `>= 20` (tested on Node 22)
- npm `>= 10`

### Install & Run
```bash
npm install
cp .env.example .env
npm run dev
```
The development server starts on `http://localhost:3000`.

### Typecheck, Automated Tests & Build
```bash
npm run lint      # TypeScript typechecking (tsc --noEmit)
npm test          # Vitest + React Testing Library unit & integration tests
npm run build     # Production static build into ./dist
```

---

## GitHub Pages Deployment

Automated CI/CD is configured in `.github/workflows/deploy.yml`:
1. Triggers on pushes to `main` (or manual workflow dispatch).
2. Runs `npm run lint` and `npm test`.
3. Builds the static Vite bundle with `VITE_BASE_PATH=/${{ github.event.repository.name }}/`.
4. Deploys `./dist` to GitHub Pages.

In your GitHub repository settings, enable **Pages -> Source: GitHub Actions**.

---

## Medico-Legal & Clinical Vetting Notice

Before deploying Easy Prescribe in live clinical practice, all consent and DAMA templates must be reviewed by a healthcare legal advisor familiar with Indian medico-legal standards (Consumer Protection Act 2019, NMC Registered Medical Practitioner Regulations), and all regional-language translations must be vetted by bilingual clinicians so risk phrasing is never softened or distorted.
