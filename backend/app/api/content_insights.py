from fastapi import APIRouter

from app.schemas.content_insights import (
    ContentInsightsRequest,
    ContentInsightsResponse,
)

from app.services.content_insights import (
    generate_content_insights,
)

router = APIRouter(
    prefix="/api/content-insights",
    tags=["Content Insights"],
)


@router.post(
    "",
    response_model=ContentInsightsResponse,
)
def get_content_insights(request: ContentInsightsRequest):

    result = generate_content_insights(
        request.content
    )

    return ContentInsightsResponse(**result)