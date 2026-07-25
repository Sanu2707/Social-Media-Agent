from apscheduler.schedulers.background import BackgroundScheduler

from app.database import SessionLocal
from app.services.scheduler import run_scheduler


scheduler = BackgroundScheduler()


def scheduled_job():
    db = SessionLocal()

    try:
        run_scheduler(db)

    finally:
        db.close()


def start_scheduler():
    scheduler.add_job(
        scheduled_job,
        "interval",
        minutes=1,
        id="social_scheduler",
        replace_existing=True,
    )

    scheduler.start()