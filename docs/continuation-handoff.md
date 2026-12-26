# Project continuation handoff

Use this note when continuing the AI Business CRM final-year project in another chat or account. The conversation itself may not transfer between accounts; keep access to this project folder or its Git repository and share this note with the new chat.

## Agreed direction

- The core project remains the AI Business CRM described by the proposal.
- Add a public information site around it (home, about, features, workflow, contact, and a CRM sign-in entry). Treat this as a presentation layer, not a replacement or expansion of the proposal's core CRM requirements.
- Customer data and CRM functions remain behind CRM account access. Do not claim the site is available to all internet users until deployment and hosting are configured.
- AI assistance must be presented as human-reviewed; do not imply the currently visible dashboard placeholders are implemented features.

## Current frontend routes

- `/`, `/about`, `/features`, `/workflow`, `/contact` — public information pages with a shared navigation/footer in `frontend/components/public-site.tsx`.
- `/crm` — existing CRM entry/dashboard in `frontend/app/crm/page.tsx`; unauthenticated visitors get the current login/register screen.
- Tailwind CSS 4 is configured with Next.js Turbopack. Page-specific Tailwind utility strings are kept with their components in `frontend/app/page.tsx` and `frontend/app/crm/page.tsx`; `frontend/app/globals.css` only imports Tailwind and sets base/theme values.
- The architecture note records the public/private boundary in `docs/architecture.md`.

## Current state and next work

- The public site has separate Home, About, Features, Workflow, and Contact routes, a shared responsive navbar with active-page state, and links into `/crm`.
- The existing CRM dashboard and authentication flow were moved intact to `/crm`; preserve them while building remaining proposal features.
- Continue with the proposal and current API/domain implementation before adding new product scope. Requirements review, proposal drafting, tasks/follow-ups, and other placeholders should be implemented as actual end-to-end CRM workflows, not described as complete merely because they appear in the interface.
- The Tailwind migration was verified with a successful `npm run build` on Next.js 16.5.3 using Turbopack.

## Start a new chat

Open this project folder (`/Users/najeeb/Desktop/fyp-ai-business-crm`) in the new account/editor if it is accessible. Paste this file's contents and ask the assistant to inspect the proposal and current code first, then continue the next proposal-aligned milestone. If the folder is not shared between accounts/devices, transfer or clone the repository before continuing.
