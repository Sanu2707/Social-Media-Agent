from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.dashboard import DashboardResponse
from app.crud.dashboard import get_dashboard_data

router = APIRouter(
    prefix="/api/dashboard",
    tags=["Dashboard"],
)


@router.get(
    "",
    response_model=DashboardResponse,
)
def dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Returns dashboard analytics for the authenticated user.

    Includes:
    - Statistics
    - Recent Drafts
    - Upcoming Schedules
    - Recent Publications
    - Posts Chart (Last 7 Days)
    - Platform Distribution
    """

    return get_dashboard_data(
        db=db,
        user_id=current_user.id,
    )