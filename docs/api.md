# Initial API Contract

All endpoints are currently under `/api/v1`. Authentication and backend role checks are the next milestone; these routes are the CRUD foundation and must not be treated as production-secure until that work is complete.

## Authentication

- `POST /auth/register` — create a sales user account
- `POST /auth/login` — return a JWT bearer token
- `GET /auth/me` — return the authenticated user

Company and lead endpoints require `Authorization: Bearer <token>`.

## Contacts and interactions

- `POST /contacts` — create a contact for a company
- `GET /contacts?company_id=...` — list contacts, optionally filtered by company
- `POST /interactions` — record a call, meeting, or other communication note

## Companies

- `POST /companies` — create a customer company
- `GET /companies` — list customer companies

## Leads

- `POST /leads` — create a lead from an inquiry
- `GET /leads` — list leads ordered by newest first
- `PATCH /leads/{lead_id}/stage` — move a lead through the pipeline

## Lead stages

`new_inquiry`, `requirements_gathering`, `estimate_in_progress`, `proposal_sent`, `won`, `lost`
