from datetime import UTC, datetime, timedelta
from uuid import uuid4

from fastapi.testclient import TestClient

from app.api.appointments import Appointment
from app.api.auth import get_current_user
from app.api.intake import IntakeReceipt
from app.db.session import SessionLocal
from app.main import app
from app.models.user import User


def test_verified_consultation():
    key = str(uuid4())
    inquiry = dict(submission_id=key, name="Demo", company=key, email="demo@example.com",
                   message="Booking system", consultation=True)
    with TestClient(app) as client, SessionLocal() as db:
        for _ in range(2):
            assert client.post("/api/v1/public/inquiries", json=inquiry).status_code == 201
        lead = db.get(IntakeReceipt, key).lead_id
        assert db.get(Appointment, lead).status == "pending"
        url = f"/api/v1/leads/{lead}/appointment"
        confirmation = dict(provider="Email", email="demo@example.com", reference=key,
                            starts_at=(datetime.now(UTC) + timedelta(days=1)).isoformat())
        assert client.post(url + "/confirm", json=confirmation).status_code == 401
        staff = User(full_name="Tester", email=key+"@example.com", password_hash="unused", role="sales")
        db.add(staff)
        db.commit()
        app.dependency_overrides[get_current_user] = lambda: staff
        try:
            assert client.post(url + "/confirm", json=confirmation).status_code == 403
            staff.role = "reviewer"
            assert client.post(url + "/confirm", json={**confirmation, "email":"other@example.com"}).status_code == 422
            assert client.post(url + "/confirm", json=confirmation).json()["status"] == "confirmed"
            assert client.post(url + "/confirm", json=confirmation).status_code == 409
            assert client.get(f"/api/v1/leads/{lead}/review").json()["appointment"]["status"] == "confirmed"
            assert client.post(url + "/cancel").json()["status"] == "cancelled"
        finally:
            app.dependency_overrides.pop(get_current_user)
