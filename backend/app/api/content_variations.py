from fastapi import APIRouter

from app.schemas.content_variations import (
    ContentVariationRequest,
    ContentVariationResponse,
)

from app.services.content_variations import (
    generate_variations,
)

router = APIRouter(
    prefix="/api/content-variations",
    tags=["Content Variations"],
)


@router.post(
    "",
    response_model=ContentVariationResponse,
)
def create_variations(
    request: ContentVariationRequest,
):

    result = generate_variations(
        request.content
    )

    return ContentVariationResponse(**result)