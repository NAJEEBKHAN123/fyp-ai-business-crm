# AI Business CRM

An AI-assisted CRM and business-operations platform for small software and IT service companies.

## Project status

This repository contains the initial implementation foundation for the FYP proposal. The first milestone is a working backend foundation with a relational data model and role-aware API boundaries. AI features will be added only after the core CRM workflow is stable.

## Planned workflow

`Customer inquiry → Lead → Requirements → Human confirmation → Proposal draft → Review → Follow-up task`

## Repository layout

- `backend/` — Python FastAPI service and domain model
- `frontend/` — Next.js App Router client styled with Tailwind CSS 4
- `docs/` — architecture, API, database, and testing notes

## Core design rules

1. AI suggestions are unverified until an authorized employee confirms them.
2. Prices, delivery dates, and contractual commitments come from staff, not AI guesses.
3. Authorization is enforced in the backend, not only in the user interface.
4. CRM records remain usable when the external AI provider is unavailable.
