from datetime import datetime

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
)
from sqlalchemy.orm import relationship

from app.database import Base


class Draft(Base):
    __tablename__ = "drafts"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
    )

    url = Column(Text, nullable=False)

    title = Column(String(500), nullable=False)

    summary = Column(Text)

    key_points = Column(Text)

    audience = Column(String(200))

    linkedin_post = Column(Text)

    twitter_post = Column(Text)

    created_at = Column(DateTime, default=datetime.utcnow)

    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )

    user = relationship(
        "User",
        back_populates="drafts",
    )

    publications = relationship(
    "Publication",
    back_populates="draft",
    cascade="all, delete-orphan",
)
    schedules = relationship(
    "Schedule",
    back_populates="draft",
    cascade="all, delete-orphan",
)