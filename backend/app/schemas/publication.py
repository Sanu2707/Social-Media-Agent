from datetime import datetime
from pydantic import BaseModel


class PublishRequest(BaseModel):
    draft_id: int
    platform: str


class PublicationResponse(BaseModel):
    id: int
    draft_id: int
    platform: str
    status: str
    platform_post_id: str | None = None
    published_at: datetime | None = None

    class Config:
        from_attributes = True