from datetime import datetime
from pydantic import BaseModel


class SocialAccountCreate(BaseModel):
    platform: str
    account_name: str
    access_token: str
    refresh_token: str | None = None
    expires_at: datetime | None = None


class SocialAccountResponse(BaseModel):
    id: int
    platform: str
    account_name: str
    expires_at: datetime | None

    class Config:
        from_attributes = True