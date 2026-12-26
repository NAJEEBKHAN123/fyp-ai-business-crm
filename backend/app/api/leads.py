from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.api.auth import require_roles
from app.models.company import Company
from app.models.lead import Lead
from app.models.user import User, UserRole
from app.schemas.lead import LeadCreate, LeadRead, LeadStageUpdate

router = APIRouter(prefix="/leads", tags=["leads"])


@router.post("", response_model=LeadRead, status_code=status.HTTP_201_CREATED)
def create_lead(
    payload: LeadCreate,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(UserRole.ADMIN, UserRole.SALES)),
) -> Lead:
    if not db.get(Company, payload.company_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Company not found")

    lead = Lead(**payload.model_dump())
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return lead


@router.get("", response_model=list[LeadRead])
def list_leads(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(UserRole.ADMIN, UserRole.SALES, UserRole.REVIEWER)),
) -> list[Lead]:
    return list(db.scalars(select(Lead).order_by(Lead.id.desc())))


@router.patch("/{lead_id}/stage", response_model=LeadRead)
def update_lead_stage(
    lead_id: int,
    payload: LeadStageUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(UserRole.ADMIN, UserRole.SALES, UserRole.REVIEWER)),
) -> Lead:
    lead = db.get(Lead, lead_id)
    if not lead:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lead not found")

    lead.stage = payload.stage.value
    db.commit()
    db.refresh(lead)
    return lead
