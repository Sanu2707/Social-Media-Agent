from typing import List
from pydantic import BaseModel


class AnalysisResponse(BaseModel):

    summary: str

    key_points: List[str]

    target_audience: str

    category: str

    linkedin_post: str

    twitter_post: str