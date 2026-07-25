from datetime import datetime
from pydantic import BaseModel


class DashboardStats(BaseModel):
    drafts: int
    scheduled: int
    published: int


class DraftItem(BaseModel):
    id: int
    title: str
    url: str
    created_at: datetime


class ScheduleItem(BaseModel):
    id: int
    platform: str
    scheduled_time: datetime
    draft_id: int


class PublicationItem(BaseModel):
    id: int
    platform: str
    status: str
    published_at: datetime


class ChartPoint(BaseModel):
    day: str
    published: int


class PlatformPoint(BaseModel):
    name: str
    value: int


class DashboardResponse(BaseModel):

    stats: DashboardStats

    recent_drafts: list[DraftItem]

    upcoming_schedules: list[ScheduleItem]

    recent_publications: list[PublicationItem]

    posts_chart: list[ChartPoint]

    platform_distribution: list[PlatformPoint]