from fastapi import APIRouter

from app.schemas.content_quality import (
    ContentQualityRequest,
    ContentQualityResponse,
)

from app.services.content_quality import (
    analyze_content_quality,
)

router = APIRouter(
    prefix="/api/content-quality",
    tags=["Content Quality"],
)


@router.post(
    "",
    response_model=ContentQualityResponse,
)
def analyze(request: ContentQualityRequest):

    result = analyze_content_quality(
        request.content,
        request.platform,
    )

    return ContentQualityResponse(**result)