from pydantic import BaseModel


class PlatformOptimizeRequest(BaseModel):
    content: str
    platform: str


class PlatformOptimizeResponse(BaseModel):
    optimized_content: str