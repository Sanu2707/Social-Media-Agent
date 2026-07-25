from typing import List

from pydantic import BaseModel


class ContentVariation(BaseModel):
    title: str
    content: str


class ContentVariationRequest(BaseModel):
    content: str


class ContentVariationResponse(BaseModel):
    variations: List[ContentVariation]