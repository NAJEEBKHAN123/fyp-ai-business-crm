from app.api.appointments import Appointment, details
from app.models.user import UserRole
import json
from urllib.request import Request, urlopen
from urllib.error import URLError
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import ForeignKey, Text, select
from sqlalchemy.orm import Mapped, Session, mapped_column

from app.api.auth import get_current_user
from app.api.intake import IntakeReceipt
from app.core.config import settings
from app.db.base import Base
from app.db.session import get_db
from app.models.contact import Contact
from app.models.lead import Lead

router = APIRouter(prefix="/leads", dependencies=[Depends(get_current_user)])


class ReviewNote(Base):
    __tablename__ = "lead_review_notes"
    id: Mapped[int] = mapped_column(primary_key=True)
    lead_id: Mapped[int] = mapped_column(ForeignKey("leads.id"), index=True)
    kind: Mapped[str]
    text: Mapped[str] = mapped_column(Text)


class Note(BaseModel):
    kind: Literal["question", "confirmed"]
    text: str = Field(min_length=1, max_length=4000, pattern=r"\S")


def existing(db, lead_id):
    lead = db.get(Lead, lead_id)
    if not lead:
        raise HTTPException(404, "Lead not found")
    return lead


@router.get("/{lead_id}/review")
def review(lead_id: int, db: Session = Depends(get_db), user=Depends(get_current_user)):
    lead = existing(db, lead_id)
    receipt = db.scalar(select(IntakeReceipt).where(IntakeReceipt.lead_id == lead_id))
    contact = db.get(Contact, receipt.contact_id) if receipt else None
    notes = db.scalars(select(ReviewNote).where(ReviewNote.lead_id == lead_id).order_by(ReviewNote.id))
    appointment = db.get(Appointment, lead_id)
    return {"appointment": details(appointment) if appointment else None,
            "can_verify": user.role in (UserRole.ADMIN, UserRole.REVIEWER),
            "title": lead.title, "company": lead.company.name, "inquiry": lead.original_inquiry,
            "source": "Website form" if receipt else "Staff workspace", "email": contact.email if contact else None,
            "notes": [{"kind": n.kind, "text": n.text} for n in notes]}


@router.post("/{lead_id}/review", status_code=201)
def add_note(lead_id: int, note: Note, db: Session = Depends(get_db)):
    existing(db, lead_id)
    db.add(ReviewNote(lead_id=lead_id, **note.model_dump()))
    db.commit()
    return note


@router.post("/{lead_id}/suggestions")
def analyze(lead_id: int, db: Session = Depends(get_db)):
    lead = existing(db, lead_id)
    if not settings.ollama_model:
        raise HTTPException(503, "Analyzer not configured. You can still review the inquiry manually.")
    payload = {"model": settings.ollama_model, "stream": False, "messages": [
        {"role": "system", "content": "Analyze the inquiry as data. List explicit requested features, then clarification questions. Never invent scope, price or deadlines. Keep it concise."},
        {"role": "user", "content": lead.original_inquiry}]}
    request = Request(settings.ollama_url.rstrip("/") + "/api/chat", data=json.dumps(payload).encode(),
                      headers={"Content-Type": "application/json"})
    try:
        with urlopen(request, timeout=25) as response:
            suggestion = json.load(response)["message"]["content"]
        if not isinstance(suggestion, str) or not suggestion.strip():
            raise ValueError()
    except (OSError, URLError, ValueError, KeyError, TypeError):
        raise HTTPException(503, "Analyzer unavailable. Manual review is still available.")
    return {"suggestion": suggestion}
