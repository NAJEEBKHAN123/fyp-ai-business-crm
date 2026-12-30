import app.api.appointments as appointments
from fastapi import APIRouter

from app.api.companies import router as companies_router
from app.api.leads import router as leads_router
from app.api.auth import router as auth_router
from app.api.review import router as review_router
from app.api.intake import router as intake_router
from app.api.contacts import router as contacts_router
from app.api.interactions import router as interactions_router

api_router = APIRouter()
api_router.include_router(auth_router)
api_router.include_router(appointments.router)
api_router.include_router(intake_router)
api_router.include_router(review_router)
api_router.include_router(contacts_router)
api_router.include_router(interactions_router)
api_router.include_router(companies_router)
api_router.include_router(leads_router)


@api_router.get("/", tags=["system"])
def api_root() -> dict[str, str]:
    return {"message": "AI Business CRM API v1"}
