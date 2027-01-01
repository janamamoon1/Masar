# MASAR — Web Frontend | v0.2

React + JavaScript + Vite + Tailwind CSS + React Router.
Based on the team-approved Google Stitch export `stitch_masar_web_design_system (5).zip`. This is a complete **frontend demonstration** of the 19 supplied screens, not a production ticketing service.

## Run locally

Install Node.js 20.19+ (or a newer supported LTS). Open the project folder in VS Code, then:

```bash
npm ci
npm run dev
```

Open http://localhost:5173 (or the URL printed by Vite). The root displays the public Home page.

- Student demo: go to Sign In and use sample data (e.g. `student@example.com`, password `demo-password`). Accept the privacy/terms prompt. No real account is checked or created.
- Operator demo: use the Operator portal preview link in the Home footer, or go to `/operator/dashboard`. Change Bus Owner / Driver to preview role-specific screens. This is not real authorization.
- Do not enter real email addresses, passwords, payment details or personal data. The contact form, payment, recovery and QR verification are simulated.

## Checks

```bash
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright tests the supplied routes, mobile/desktop layout, language switch and sample flows. It starts its own dev server on port 5176.
`npm run preview` serves the production build locally.

## Structure

```text
src/
  app/                 Route registry, lazy loading, not-found page
  assets/              Approved logos and original images (deduplicated)
  components/
    layout/            Shared layouts and role-aware portal sidebar
    ui/                Native React buttons, cards, email input (phase 1)
    stitch/            View adapter, demo booking card, error boundary
  controllers/         Scoped demo interaction modules for the Stitch screens
  context/             Shared language preference
  i18n/                Translations for the native account recovery page
  lib/                 Validation helpers
  pages/
    public/            Public website and legal pages
    auth/              Sign in, sign up, account recovery
    student/           Student portal (7 pages)
    operator/          Operator portal (6 pages)
  services/            Demo session and auth adapter
  styles/              Global styles and responsive/RTL support
docs/                  Design system, source navigation documentation and route registry
tests/                 Node unit tests
e2e/                   Playwright browser tests
```

## Route inventory

| Public and authentication | URL |
| --- | --- |
| Home (includes How It Works and FAQ) | `/` |
| About and Contact | `/about` |
| Privacy & Terms | `/privacy` |
| Student Sign In | `/login` |
| Student Sign Up | `/signup` |
| Forgot Password | `/forgot-password` |

| Student portal | URL |
| --- | --- |
| Dashboard | `/student/dashboard` |
| Browse Trips | `/student/trips` |
| Booking Review & Payment | `/student/booking/payment` |
| Digital Ticket | `/student/ticket` |
| My Tickets | `/student/tickets` |
| Booking History | `/student/history` |
| My Profile | `/student/profile` |

| Operator portal | URL |
| --- | --- |
| Dashboard | `/operator/dashboard` |
| Assigned Trips | `/operator/trips` |
| Passenger List | `/operator/passengers` |
| QR Scanner | `/operator/scanner` |
| Ticket Verification | `/operator/verification` |
| Validation History | `/operator/history` |

## Technical decisions

- The supplied visual markup was converted into native JSX screen components, using the original Tailwind classes and local assets, not an iframe or CDN HTML document. Route modules are lazily loaded. The approved design tokens are centralized in `tailwind.config.js`.
- Phase 1 account recovery remains a fully controlled React form. To meet the delivery schedule, the other screens retain their supplied bilingual strings and interaction logic in **scoped ES-module UI controllers**. The PageFrame owns their lifecycle and cleans up event handlers and timers when a screen unmounts. These controllers are intentionally transitional: move the feature-specific state to React hooks and controlled components as part of the follow-up refactoring.
- Shared student/operator navigation is data driven; common language preference and demo role are centralized. All links inside the app use React Router navigation (except legal links explicitly opened in a new tab).
- The last successful mock booking is shared across the demo payment, digital ticket, tickets and booking history in session storage. Other table/route entries are sample records from the design. Profile changes are only a UI preview in the current page.
- No external image, icon or font CDN is required at runtime.

## Production integration checklist (not done)

- Backend contract and base URL; real authentication/registration/recovery and server-side consent.
- Real authorization and protected routes (student, owner, driver, admin). Role switching in this build is only a preview; direct portal URLs are intentionally accessible for team review.
- Booking, trip inventory, reservation expiry and payments managed by the server, with a real payment provider only if approved. No real money is charged.
- Ticket issuance, signed QR code, camera/QR scanner, validation and history APIs. The graphic and scanner in the demo are illustrative, not a real scannable ticket.
- Persist profile/contact data only with a confirmed API and authorized data handling.
- Finalize all example labels, routes and numbers with the team. Review Privacy & Terms copy before release; the supplied draft is not legal advice.
- Admin portal not included: no Admin Portal design was supplied.
- Production deployment must serve `index.html` for client-side routes.

## GitHub team workflow

This package is source code, with no `node_modules`, build output, secrets or Git history. Do not overwrite the team's existing repository. First inspect and clone the shared repository. Use an agreed feature branch, place the files in the existing frontend directory (or repository root if the repo is dedicated to frontend), run unit tests, build and browser checks, then:

```bash
git status
git add <frontend-files>
git commit -m "Build MASAR frontend screens and preview flows"
git push -u origin feature/masar-frontend
```

Open a Pull Request against the team's agreed base branch. Do not push directly to main. The repo URL and write access still need to be confirmed.
