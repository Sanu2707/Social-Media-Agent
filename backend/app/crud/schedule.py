from datetime import datetime

from sqlalchemy.orm import Session

from app.models.schedule import Schedule


def create_schedule(
    db: Session,
    draft_id: int,
    platform: str,
    scheduled_time: datetime,
):
    schedule = Schedule(
        draft_id=draft_id,
        platform=platform,
        scheduled_time=scheduled_time,
    )

    db.add(schedule)
    db.commit()
    db.refresh(schedule)

    return schedule


def get_schedules(db: Session):
    return (
        db.query(Schedule)
        .order_by(Schedule.scheduled_time)
        .all()
    )


def get_schedule(
    db: Session,
    schedule_id: int,
):
    return (
        db.query(Schedule)
        .filter(Schedule.id == schedule_id)
        .first()
    )


def update_schedule_status(
    db: Session,
    schedule_id: int,
    status: str,
):
    schedule = get_schedule(
        db,
        schedule_id,
    )

    if schedule is None:
        return None

    schedule.status = status

    db.commit()
    db.refresh(schedule)

    return schedule


def delete_schedule(
    db: Session,
    schedule_id: int,
):
    schedule = get_schedule(
        db,
        schedule_id,
    )

    if schedule is None:
        return None

    db.delete(schedule)
    db.commit()

    return schedule


def get_pending_schedules(db: Session):
    return (
        db.query(Schedule)
        .filter(
            Schedule.status == "scheduled",
            Schedule.scheduled_time <= datetime.utcnow(),
        )
        .all()
    )

def update_schedule_date(
    db: Session,
    schedule_id: int,
    scheduled_time,
):
    schedule = (
        db.query(Schedule)
        .filter(
            Schedule.id == schedule_id
        )
        .first()
    )

    if not schedule:
        return None

    schedule.scheduled_time = scheduled_time

    db.commit()
    db.refresh(schedule)

    return schedule