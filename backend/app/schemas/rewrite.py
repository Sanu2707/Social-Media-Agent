from pydantic import BaseModel


class RewriteRequest(BaseModel):
    content: str
    tone: str


class RewriteResponse(BaseModel):
    rewritten_content: str