from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class InteractionCreate(BaseModel):
    interaction_type: str = Field(min_length=2, max_length=40)
    notes: str = Field(min_length=3)
    company_id: int
    contact_id: int | None = None
    lead_id: int | None = None


class InteractionRead(InteractionCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    occurred_at: datetime
    created_by: int
