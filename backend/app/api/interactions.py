from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.auth import get_current_user, require_roles
from app.db.session import get_db
from app.models.company import Company
from app.models.contact import Contact
from app.models.interaction import Interaction
from app.models.lead import Lead
from app.models.user import User, UserRole
from app.schemas.interaction import InteractionCreate, InteractionRead

router = APIRouter(prefix="/interactions", tags=["interactions"])


@router.get("", response_model=list[InteractionRead])
def list_interactions(
    contact_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.SALES, UserRole.REVIEWER)),
) -> list[Interaction]:
    return (
        db.query(Interaction)
        .filter(Interaction.contact_id == contact_id)
        .order_by(Interaction.occurred_at.desc(), Interaction.id.desc())
        .all()
    )


@router.post("", response_model=InteractionRead, status_code=status.HTTP_201_CREATED)
def create_interaction(
    payload: InteractionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.SALES, UserRole.REVIEWER)),
) -> Interaction:
    if not db.get(Company, payload.company_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Company not found")
    if payload.contact_id is not None and not db.query(Contact).filter_by(id=payload.contact_id, company_id=payload.company_id).first():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact not found")
    if payload.lead_id is not None and not db.query(Lead).filter_by(id=payload.lead_id, company_id=payload.company_id).first():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lead not found")
    interaction = Interaction(**payload.model_dump(), created_by=current_user.id)
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    return interaction
