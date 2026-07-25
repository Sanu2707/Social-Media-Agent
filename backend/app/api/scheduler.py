from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.scheduler import run_scheduler

router = APIRouter(
    prefix="/api/scheduler",
    tags=["Scheduler"],
)


@router.post("/run")
def execute_scheduler(
    db: Session = Depends(get_db),
):
    publications = run_scheduler(db)

    return {
        "processed": len(publications),
        "publications": publications,
    }