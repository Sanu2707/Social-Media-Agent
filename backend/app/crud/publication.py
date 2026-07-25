from sqlalchemy.orm import Session

from app.models.publication import Publication


def create_publication(
    db: Session,
    draft_id: int,
    result: dict,
):
    publication = Publication(
        draft_id=draft_id,
        platform=result["platform"],
        status=result["status"],
        platform_post_id=result["platform_post_id"],
        published_at=result["published_at"],
    )

    db.add(publication)
    db.commit()
    db.refresh(publication)

    return publication


def get_publications_by_draft(
    db: Session,
    draft_id: int,
):
    return (
        db.query(Publication)
        .filter(Publication.draft_id == draft_id)
        .all()
    )