from collections import Counter
from datetime import datetime, timedelta

from app.models.publication import Publication


def get_posts_last_7_days(db):
    today = datetime.utcnow().date()

    data = []

    for i in range(6, -1, -1):

        day = today - timedelta(days=i)

        count = (
            db.query(Publication)
            .filter(
                Publication.published_at >= datetime.combine(
                    day,
                    datetime.min.time(),
                ),
                Publication.published_at < datetime.combine(
                    day + timedelta(days=1),
                    datetime.min.time(),
                ),
            )
            .count()
        )

        data.append(
            {
                "day": day.strftime("%a"),
                "published": count,
            }
        )

    return data


def get_platform_distribution(db):

    publications = db.query(Publication).all()

    counter = Counter(
        p.platform
        for p in publications
    )

    return [

        {

            "name": platform.capitalize(),

            "value": count,

        }

        for platform, count in counter.items()

    ]