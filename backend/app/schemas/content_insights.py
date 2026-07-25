from pydantic import BaseModel
from typing import List


class ContentInsightsRequest(BaseModel):
    content: str


class ContentInsightsResponse(BaseModel):
    hashtags: List[str]
    emojis: List[str]
    engagement_score: int
    suggestion: str