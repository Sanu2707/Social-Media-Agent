from typing import List

from pydantic import BaseModel


class ContentQualityRequest(BaseModel):
    content: str
    platform: str


class ContentQualityResponse(BaseModel):
    overall_score: int
    readability_score: int
    grammar_score: int
    engagement_score: int
    platform_score: int
    sentiment: str
    has_call_to_action: bool
    strengths: List[str]
    improvements: List[str]