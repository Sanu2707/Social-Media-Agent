from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    ForeignKey,
)

from sqlalchemy.orm import relationship

from app.database import Base


class Publication(Base):
    __tablename__ = "publications"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    draft_id = Column(
        Integer,
        ForeignKey("drafts.id"),
        nullable=False,
    )

    platform = Column(
        String(50),
        nullable=False,
    )

    status = Column(
        String(50),
        default="pending",
    )

    platform_post_id = Column(
        String(255),
        nullable=True,
    )

    published_at = Column(
        DateTime,
        nullable=True,
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
    )

    draft = relationship(
        "Draft",
        back_populates="publications",
    )