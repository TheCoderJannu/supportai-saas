from fastapi import APIRouter

from app.core.config import settings
from app.schemas.health import Health

router = APIRouter(tags=["health"])


@router.get("/health", response_model=Health)
def health() -> Health:
    return Health(status="ok", service=settings.app_name)
