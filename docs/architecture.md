# Initial Architecture

## Layers

1. **Next.js frontend with Tailwind CSS** — a public informational site plus the authenticated CRM screens for customers, leads, requirements, proposals, tasks, and dashboards. Tailwind utility classes are the styling approach on both public and CRM routes.
2. **FastAPI backend** — authentication, authorization, validation, workflow rules, and REST endpoints.
3. **Business services** — CRM, requirements review, proposal drafting, task management, and reporting.
4. **PostgreSQL** — relational records with foreign keys and auditability.
5. **Controlled AI adapter** — sends only approved context to an existing language-model API.

## Public site and private CRM boundary

- Public informational routes are `/` (home), `/about`, `/features`, `/workflow`, and `/contact`; they share the same primary navigation and footer.
- `/` is the public project/product overview and gives a path to the CRM.
- `/crm` is the CRM entry point. Visitors see the existing sign-in/create-account screen; authenticated users reach the CRM dashboard.
- The public page does not expose customer records or CRM data and does not add a public contact-data endpoint.
- This public information layer is an added presentation layer around the proposal's CRM system, not a replacement for its core CRM scope. It must not be described as a deployed public service until hosting and deployment are configured.

## First implementation milestone

- Health endpoint
- Database configuration
- User and company entities
- Lead entity with pipeline stages
- Role enum and authorization boundary
- API package structure ready for incremental features

## Milestone status

The initial milestone is implemented in the repository. Company and lead CRUD endpoints are now available, including lead-stage updates and automatic table initialization for local development. Authentication, backend authorization, migrations, and tests remain required before production use.
