from datetime import UTC, datetime
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, ConfigDict, EmailStr, Field, FutureDatetime
from sqlalchemy import ForeignKey, String, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Mapped, Session, mapped_column

from app.api.auth import require_roles
from app.db.base import Base
from app.db.session import get_db
from app.models.contact import Contact
from app.models.user import User, UserRole

router = APIRouter(prefix="/leads", tags=["appointments"])


class Appointment(Base):
    __tablename__ = "consultation_appointments"
    lead_id: Mapped[int] = mapped_column(ForeignKey("leads.id"), primary_key=True)
    contact_id: Mapped[int] = mapped_column(ForeignKey("contacts.id"))
    status: Mapped[str] = mapped_column(default="pending")
    starts_at: Mapped[str | None]
    reference: Mapped[str | None] = mapped_column(String(180), unique=True)
    verified_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"))
    verified_at: Mapped[str | None]
    cancelled_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"))
    cancelled_at: Mapped[str | None]


class Confirmation(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    email: EmailStr
    provider: Literal["Email", "Calendly", "TidyCal"]
    reference: str = Field(min_length=3, max_length=150)
    starts_at: FutureDatetime


def details(row: Appointment):
    return {"status": row.status, "starts_at": row.starts_at, "reference": row.reference}


def transition(db, lead_id, expected, **changes):
    result = db.execute(update(Appointment).where(
        Appointment.lead_id == lead_id, Appointment.status == expected
    ).values(**changes))
    if not result.rowcount:
        raise HTTPException(409, "Appointment changed. Refresh the lead.")
    db.commit()
    return details(db.get(Appointment, lead_id))


@router.post("/{lead_id}/appointment/confirm")
def confirm(lead_id: int, payload: Confirmation, db: Session = Depends(get_db),
            user: User = Depends(require_roles(UserRole.ADMIN, UserRole.REVIEWER))):
    row = db.get(Appointment, lead_id)
    if not row:
        raise HTTPException(404, "Consultation request not found")
    contact = db.get(Contact, row.contact_id)
    if not contact or (contact.email or "").casefold() != payload.email.casefold():
        raise HTTPException(422, "Booking email does not match the inquiry.")
    if payload.starts_at.tzinfo is None:
        raise HTTPException(422, "Include a time zone.")
    try:
        return transition(db, lead_id, "pending", status="confirmed",
                          starts_at=payload.starts_at.astimezone(UTC).isoformat(),
                          reference=f"{payload.provider}: {payload.reference}",
                          verified_by=user.id, verified_at=datetime.now(UTC).isoformat())
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "Booking reference already recorded.")


@router.post("/{lead_id}/appointment/cancel")
def cancel(lead_id: int, db: Session = Depends(get_db),
           user: User = Depends(require_roles(UserRole.ADMIN, UserRole.REVIEWER))):
    return transition(db, lead_id, "confirmed", status="cancelled",
                      cancelled_by=user.id, cancelled_at=datetime.now(UTC).isoformat())
