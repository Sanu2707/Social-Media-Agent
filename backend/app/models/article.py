from pydantic import BaseModel, HttpUrl
from typing import Optional, List


class Article(BaseModel):
    title: str
    content: str

    source_url: HttpUrl

    author: Optional[str] = None
    publish_date: Optional[str] = None

    description: Optional[str] = None

    image: Optional[str] = None

    language: Optional[str] = None

    keywords: List[str] = []

    reading_time: Optional[int] = None