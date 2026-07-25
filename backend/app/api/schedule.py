from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User

from app.schemas.schedule import (
    ScheduleCreate,
    ScheduleResponse,
    ScheduleUpdate,
)

from app.crud.draft import get_draft

from app.crud.schedule import (
    create_schedule,
    get_schedules,
    get_schedule,
    delete_schedule,
    update_schedule_date,
)

router = APIRouter(
    prefix="/api/schedules",
    tags=["Scheduling"],
)


@router.post(
    "",
    response_model=ScheduleResponse,
)
def schedule_post(
    request: ScheduleCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    draft = get_draft(
        db,
        request.draft_id,
        current_user.id,
    )

    if draft is None:
        raise HTTPException(
            status_code=404,
            detail="Draft not found",
        )

    return create_schedule(
        db,
        draft.id,
        request.platform,
        request.scheduled_time,
    )


@router.get(
    "",
    response_model=list[ScheduleResponse],
)
def list_schedules(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_schedules(db)


@router.get(
    "/{schedule_id}",
    response_model=ScheduleResponse,
)
def get_single_schedule(
    schedule_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    schedule = get_schedule(
        db,
        schedule_id,
    )

    if schedule is None:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found",
        )

    return schedule


@router.delete("/{schedule_id}")
def remove_schedule(
    schedule_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    schedule = delete_schedule(
        db,
        schedule_id,
    )

    if schedule is None:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found",
        )

    return {
        "message": "Schedule deleted successfully"
    }

@router.put("/{schedule_id}")
def update_schedule(
    schedule_id: int,
    schedule: ScheduleUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    updated = update_schedule_date(
        db,
        schedule_id,
        schedule.scheduled_time,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found",
        )

    return updated