from pydantic import BaseModel, ConfigDict, Field

from app.models.lead import LeadStage


class LeadCreate(BaseModel):
    title: str = Field(min_length=2, max_length=200)
    original_inquiry: str = Field(min_length=5)
    company_id: int
    owner_id: int | None = None


class LeadRead(LeadCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    stage: LeadStage


class LeadStageUpdate(BaseModel):
    stage: LeadStage
