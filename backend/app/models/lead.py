from enum import StrEnum

from sqlalchemy import ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class LeadStage(StrEnum):
    NEW_INQUIRY = "new_inquiry"
    REQUIREMENTS_GATHERING = "requirements_gathering"
    ESTIMATE_IN_PROGRESS = "estimate_in_progress"
    PROPOSAL_SENT = "proposal_sent"
    WON = "won"
    LOST = "lost"


class Lead(Base):
    __tablename__ = "leads"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))
    original_inquiry: Mapped[str] = mapped_column(Text)
    stage: Mapped[str] = mapped_column(String(40), default=LeadStage.NEW_INQUIRY.value, index=True)
    company_id: Mapped[int] = mapped_column(ForeignKey("companies.id"), index=True)
    owner_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), index=True)

    company = relationship("Company", back_populates="leads")
