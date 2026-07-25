from pydantic import BaseModel
from typing import Optional


class ArticleResponse(BaseModel):
    title: str
    author: Optional[str] = None
    publish_date: Optional[str] = None
    image: Optional[str] = None
    content: str