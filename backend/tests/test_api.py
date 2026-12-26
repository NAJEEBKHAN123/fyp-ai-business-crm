from fastapi.testclient import TestClient
from uuid import uuid4

from app.main import app


def test_core_crm_workflow() -> None:
    with TestClient(app) as client:
        suffix = uuid4().hex
        email = f"smoke-{suffix}@example.com"
        company_name = f"Smoke Test IT Company {suffix}"
        assert client.get("/health").status_code == 200

        registration = client.post(
            "/api/v1/auth/register",
            json={
                "full_name": "Smoke Test User",
                "email": email,
                "password": "secure-password-123",
            },
        )
        assert registration.status_code in (201, 409)
        login = client.post(
            "/api/v1/auth/login",
            json={"email": email, "password": "secure-password-123"},
        )
        assert login.status_code == 200
        client.headers["Authorization"] = f"Bearer {login.json()['access_token']}"
        assert client.get("/api/v1/auth/me").status_code == 200

        company_response = client.post(
            "/api/v1/companies",
            json={"name": company_name, "industry": "Software"},
        )
        assert company_response.status_code == 201
        company_id = company_response.json()["id"]

        lead_response = client.post(
            "/api/v1/leads",
            json={
                "title": "Business website",
                "original_inquiry": "Build a business website",
                "company_id": company_id,
            },
        )
        assert lead_response.status_code == 201
        lead_id = lead_response.json()["id"]

        stage_response = client.patch(
            f"/api/v1/leads/{lead_id}/stage",
            json={"stage": "requirements_gathering"},
        )
        assert stage_response.status_code == 200
        assert stage_response.json()["stage"] == "requirements_gathering"

        contact_response = client.post(
            "/api/v1/contacts",
            json={
                "full_name": "Ayesha Khan",
                "email": f"contact-{suffix}@example.com",
                "job_title": "Operations Manager",
                "company_id": company_id,
            },
        )
        assert contact_response.status_code == 201
        contact_id = contact_response.json()["id"]

        interaction_response = client.post(
            "/api/v1/interactions",
            json={
                "interaction_type": "meeting",
                "notes": "Confirmed the initial project inquiry and next questions.",
                "company_id": company_id,
                "contact_id": contact_id,
                "lead_id": lead_id,
            },
        )
        assert interaction_response.status_code == 201
        assert interaction_response.json()["created_by"] > 0
