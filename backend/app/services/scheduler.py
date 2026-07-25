from app.crud.schedule import (
    get_pending_schedules,
    update_schedule_status,
)

from app.crud.publication import create_publication

from app.crud.draft import get_draft

from app.services.publisher import get_publisher


def run_scheduler(db):
    completed = []

    schedules = get_pending_schedules(db)

    for schedule in schedules:

        draft = get_draft(
            db,
            schedule.draft_id,
            schedule.draft.user_id,
        )

        if draft is None:
            continue

        publisher = get_publisher(
            schedule.platform
        )

        result = publisher.publish(draft)

        publication = create_publication(
            db,
            draft.id,
            result,
        )

        update_schedule_status(
            db,
            schedule.id,
            "completed",
        )

        completed.append(publication)

    return completed