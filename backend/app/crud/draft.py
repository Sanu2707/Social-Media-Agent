from sqlalchemy.orm import Session

from app.models.draft import Draft


def create_draft(
    db: Session,
    user_id: int,
    data: dict,
):
    draft = Draft(
        user_id=user_id,
        **data,
    )

    db.add(draft)
    db.commit()
    db.refresh(draft)

    return draft


def get_drafts(
    db: Session,
    user_id: int,
):
    return (
        db.query(Draft)
        .filter(Draft.user_id == user_id)
        .order_by(Draft.created_at.desc())
        .all()
    )


def get_draft(
    db: Session,
    draft_id: int,
    user_id: int,
):
    return (
        db.query(Draft)
        .filter(
            Draft.id == draft_id,
            Draft.user_id == user_id,
        )
        .first()
    )


def update_draft(
    db,
    draft_id,
    user_id,
    data,
):

    draft = get_draft(db, draft_id, user_id)

    

    if not draft:
        return None

    for key, value in data.items():
        setattr(draft, key, value)

    db.commit()
    db.refresh(draft)

    return draft


def delete_draft(
    db: Session,
    draft_id: int,
    user_id: int,
):
    draft = get_draft(
        db,
        draft_id,
        user_id,
    )

    if not draft:
        return None

    db.delete(draft)
    db.commit()

    return draft