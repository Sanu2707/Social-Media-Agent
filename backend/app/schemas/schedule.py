from datetime import datetime

from pydantic import BaseModel


class ScheduleCreate(BaseModel):
    draft_id: int
    platform: str
    scheduled_time: datetime


class ScheduleResponse(BaseModel):
    id: int
    draft_id: int
    platform: str
    scheduled_time: datetime
    status: str

    class Config:
        from_attributes = True

class ScheduleUpdate(BaseModel):
    scheduled_time: datetime