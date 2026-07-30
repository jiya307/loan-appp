# Meridian Bank — Multi-Step Loan Application Platform

A production-grade, 10-step loan origination frontend built with **React 19 + JavaScript (JSX)**, Vite, Tailwind CSS v4, Zustand, React Hook Form, Zod, and Framer Motion. Simulates a real digital-banking loan application: identity verification, conditional employment forms, live EMI/eligibility scoring, document upload with compression, e-signature capture, and auto-saved progress.

> This project uses plain `.jsx` files — no TypeScript.

---

## Tech Stack

| Concern | Library |
|---|---|
| Build tool | Vite 8 |
| UI framework | React 19 (functional components + hooks) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Routing | React Router DOM v7 |
| Forms | React Hook Form + Zod (`@hookform/resolvers`) |
| Global state | Zustand (with `persist` → localStorage auto-save) |
| Animation | Framer Motion |
| File upload | react-dropzone + browser-image-compression |
| E-signature | react-signature-canvas |
| Notifications | react-hot-toast |
| Icons | lucide-react |
| E2E tests | Playwright |

---

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run lint      # oxlint
```

### Running E2E tests

```bash
npx playwright install   # first time only, downloads browser binaries
npm run test:e2e
npm run test:e2e:ui      # interactive UI mode
```

---

## Folder Structure

```
src/
├── api/              # Mock backend layer (KYC verification, submission)
├── components/
│   ├── documents/    # Document upload widgets
│   ├── layout/       # Step rail, step header/footer, mobile progress
│   ├── steps/        # One component per wizard step (Step1…Step10)
│   └── ui/           # Reusable primitives: Button, Card, Input, FormField
├── constants/        # Loan types, step config, dropdown option lists
├── layouts/           # ApplicationLayout (navy rail + main content shell)
├── pages/             # LandingPage, ApplicationPage (route-level)
├── schemas/           # Zod validation schemas per step
├── store/             # Zustand store (single source of truth + persistence)
├── utils/             # EMI/DTI/approval-score calculations, regex validators
tests/e2e/              # Playwright specs
```

---

## Application Flow (10 Steps)

1. **Loan Type** — Personal / Home / Business, drives every later step
2. **Personal Details** — real-time validated, age auto-computed from DOB
3. **Identity Verification** — simulated PAN & Aadhaar KYC calls with loading/verified/invalid states
4. **Address** — current + permanent, "same as current" toggle, state → district cascading selects
5. **Employment** — fields conditionally rendered per loan type (salaried / property / business)
6. **Financial Details** — live Debt-to-Income ratio as you type
7. **Loan Details** — live EMI, DTI-with-new-loan, and a heuristic approval-probability score
8. **Documents** — drag-and-drop upload, client-side image compression, progress bar, preview, remove, 5MB limit
9. **E-Signature** — draw with mouse/touch, undo, clear, save, preview
10. **Review & Submit** — full read-only summary with per-section "Edit" links, then simulated submission + confirmation screen

### Auto-save & Resume

Every field is written to `localStorage` via Zustand's `persist` middleware as the user types. The landing page detects an in-progress application and offers **Resume Application**, deep-linking straight back into the wizard at the step the user left off.

### Cross-step validation examples implemented

- Applicant must be 18+ (blocked at Step 2)
- Home Loan: loan amount must be less than declared property value (Step 7)
- Business Loan: GSTIN becomes a required, pattern-validated field (Step 5)
- Personal Loan: employer becomes a required field (Step 5)
- Step 7 computes an approval-probability score from credit score, DTI, income surplus, age band, and experience; a low score surfaces a review notice on the final step rather than blocking submission outright (routed to manual underwriting)

---

## Notes on the Mock Backend

`src/api/mockApi.js` simulates network latency and returns success/failure payloads for PAN verification, Aadhaar verification, and final submission — there is no real backend or KYC provider involved. Swap these functions for real API calls when integrating with an actual loan-origination backend.

## Data & Privacy Note

Documents and signatures are stored as base64 strings in `localStorage` for this demo so that "auto-save" and "resume" work without a server. In a real production system, uploaded files should go directly to secure object storage (e.g. S3) via signed URLs rather than through client-side storage.
