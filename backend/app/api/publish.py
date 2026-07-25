from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User

from app.schemas import (
    PublishRequest,
    PublicationResponse,
)

from app.crud.draft import get_draft
from app.crud.publication import create_publication , get_publications_by_draft

from app.services.publisher import get_publisher

router = APIRouter(
    prefix="/api/publish",
    tags=["Publishing"],
)


@router.post(
    "",
    response_model=PublicationResponse,
)
def publish(
    request: PublishRequest,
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

    publisher = get_publisher(
        request.platform
    )

    result = publisher.publish(draft)

    publication = create_publication(
        db,
        draft.id,
        result,
    )

    return publication

@router.get("/{draft_id}")
def publication_history(
    draft_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    draft = get_draft(
        db,
        draft_id,
        current_user.id,
    )

    if draft is None:
        raise HTTPException(
            status_code=404,
            detail="Draft not found",
        )

    return get_publications_by_draft(
        db,
        draft_id,
    )