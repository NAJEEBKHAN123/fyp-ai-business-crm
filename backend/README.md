# Backend

## Local setup

Create a virtual environment, install `requirements.txt`, then run:

```bash
uvicorn app.main:app --reload
```

The first health check is available at `GET /health`.

The initial CRM endpoints are available under `/api/v1`:

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`

- `POST /api/v1/companies`
- `GET /api/v1/companies`
- `POST /api/v1/leads`
- `GET /api/v1/leads`
- `PATCH /api/v1/leads/{lead_id}/stage`

These endpoints are intentionally the first CRUD milestone. Do not expose them publicly until authentication, authorization, migrations, and automated tests are added.

The development API allows browser requests from `http://localhost:3000` and `http://127.0.0.1:3000` so the local Next.js client can authenticate and call the API.
