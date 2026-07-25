from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas import DraftCreate, DraftUpdate, DraftResponse

from app.crud.draft import (
    create_draft,
    get_drafts,
    get_draft,
    update_draft,
    delete_draft,
)

router = APIRouter(
    prefix="/api/drafts",
    tags=["Drafts"],
)


@router.post("", response_model=DraftResponse)
def save_draft(
    draft: DraftCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_draft(
        db,
        current_user.id,
        draft.model_dump(),
    )


@router.get("", response_model=list[DraftResponse])
def list_drafts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_drafts(
        db,
        current_user.id,
    )


@router.get("/{draft_id}", response_model=DraftResponse)
def get_single_draft(
    draft_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    draft = get_draft(
        db,
        draft_id,
        current_user.id,
    )

    if not draft:
        raise HTTPException(
            status_code=404,
            detail="Draft not found",
        )

    return draft


@router.put("/{draft_id}", response_model=DraftResponse)
def edit_draft(
    draft_id: int,
    data: DraftUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    draft = update_draft(
        db,
        draft_id,
        current_user.id,
        data.model_dump(exclude_unset=True),
    )

    if not draft:
        raise HTTPException(
            status_code=404,
            detail="Draft not found",
        )

    return draft


@router.delete("/{draft_id}")
def remove_draft(
    draft_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    draft = delete_draft(
        db,
        draft_id,
        current_user.id,
    )

    if not draft:
        raise HTTPException(
            status_code=404,
            detail="Draft not found",
        )

    return {
        "message": "Draft deleted successfully"
    }