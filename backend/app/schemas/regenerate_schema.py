from pydantic import BaseModel

from app.schemas.article_schema import ArticleResponse


class RegenerateRequest(BaseModel):

    section: str

    article: ArticleResponse