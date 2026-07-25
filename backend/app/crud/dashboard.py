from app.models.draft import Draft
from app.models.schedule import Schedule
from app.models.publication import Publication

from app.crud.analytics import (
    get_posts_last_7_days,
    get_platform_distribution,
)


def get_dashboard_data(db, user_id):

    drafts = (
        db.query(Draft)
        .filter(Draft.user_id == user_id)
        .all()
    )

    schedules = (
        db.query(Schedule)
        .join(Draft)
        .filter(Draft.user_id == user_id)
        .all()
    )

    publications = (
        db.query(Publication)
        .join(Draft)
        .filter(Draft.user_id == user_id)
        .all()
    )

    return {

        "stats": {

            "drafts": len(drafts),

            "scheduled": len(schedules),

            "published": len(publications),

        },

        "recent_drafts": [

            {

                "id": d.id,

                "title": d.title,

                "url": d.url,

                "created_at": d.created_at,

            }

            for d in drafts[-5:]

        ],

        "upcoming_schedules": [

            {

                "id": s.id,

                "platform": s.platform,

                "scheduled_time": s.scheduled_time,

                "draft_id": s.draft_id,

            }

            for s in schedules[:5]

        ],

        "recent_publications": [

            {

                "id": p.id,

                "platform": p.platform,

                "status": p.status,

                "published_at": p.published_at,

            }

            for p in publications[-5:]

        ],

        "posts_chart": get_posts_last_7_days(db),

        "platform_distribution": get_platform_distribution(db),

    }