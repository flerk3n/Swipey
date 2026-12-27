"""Dashboard numbers derived from when ideas were saved."""
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Query

from .. import repository
from ..deps import current_user
from ..models import StatsResponse
from ..services.stats import summarise

router = APIRouter(tags=["stats"])


@router.get("/stats", response_model=StatsResponse)
def get_stats(
    utc_offset_minutes: int = Query(0, ge=-14 * 60, le=14 * 60),
    user_id: str = Depends(current_user),
) -> StatsResponse:
    saved_at = repository.list_saved_times(user_id)
    return StatsResponse(**summarise(saved_at, datetime.now(timezone.utc), utc_offset_minutes))
