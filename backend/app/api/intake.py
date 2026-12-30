from app.api.appointments import Appointment
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from sqlalchemy import ForeignKey, String, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Mapped, Session, mapped_column

from app.db.base import Base
from app.db.session import get_db
from app.models.company import Company
from app.models.contact import Contact
from app.models.lead import Lead

router = APIRouter(tags=["public intake"])


class IntakeReceipt(Base):
    __tablename__ = "website_inquiries"
    submission_id: Mapped[str] = mapped_column(String(36), primary_key=True)
    lead_id: Mapped[int] = mapped_column(ForeignKey("leads.id"), unique=True)
    contact_id: Mapped[int] = mapped_column(ForeignKey("contacts.id"))


class Inquiry(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")
    consultation: bool = False
    submission_id: UUID
    name: str = Field(min_length=1, max_length=160)
    company: str = Field(min_length=1, max_length=160)
    email: EmailStr = Field(max_length=255)
    message: str = Field(min_length=5, max_length=4000)


@router.post("/public/inquiries", status_code=201)
def submit_inquiry(payload: Inquiry, db: Session = Depends(get_db)):
    key = str(payload.submission_id)
    for attempt in range(2):
        if db.get(IntakeReceipt, key):
            break
        try:
            company = db.scalar(select(Company).where(Company.name == payload.company))
            if company is None:
                company = Company(name=payload.company)
                db.add(company)
                db.flush()
            contact = Contact(company_id=company.id, full_name=payload.name, email=str(payload.email))
            kind = "Consultation" if payload.consultation else "Website inquiry"
            lead = Lead(company_id=company.id, title=f"{kind}: {payload.company}", original_inquiry=payload.message)
            db.add_all([contact, lead])
            db.flush()
            if payload.consultation:
                db.add(Appointment(lead_id=lead.id, contact_id=contact.id))
            db.add(IntakeReceipt(submission_id=key, lead_id=lead.id, contact_id=contact.id))
            db.commit()
            break
        except IntegrityError:
            db.rollback()
            if attempt:
                raise HTTPException(409, "Could not save the inquiry. Please retry.")
    return {"received": True}
