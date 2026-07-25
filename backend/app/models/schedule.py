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


class Schedule(Base):
    __tablename__ = "schedules"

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

    scheduled_time = Column(
        DateTime,
        nullable=False,
    )

    status = Column(
        String(50),
        default="scheduled",
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
    )

    draft = relationship(
        "Draft",
        back_populates="schedules",
    )