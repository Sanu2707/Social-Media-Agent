from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class DraftBase(BaseModel):
    url: str
    title: str
    summary: Optional[str] = None
    key_points: Optional[str] = None
    audience: Optional[str] = None
    linkedin_post: Optional[str] = None
    twitter_post: Optional[str] = None


class DraftCreate(DraftBase):
    pass


class DraftUpdate(BaseModel):
    url: Optional[str] = None
    title: Optional[str] = None
    summary: Optional[str] = None
    key_points: Optional[str] = None
    audience: Optional[str] = None
    linkedin_post: Optional[str] = None
    twitter_post: Optional[str] = None


class DraftResponse(DraftBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True