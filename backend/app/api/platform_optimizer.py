from fastapi import APIRouter

from app.schemas.platform_optimizer import (
    PlatformOptimizeRequest,
    PlatformOptimizeResponse,
)

from app.services.platform_optimizer import optimize_for_platform

router = APIRouter(
    prefix="/api/platform-optimize",
    tags=["Platform Optimizer"],
)


@router.post(
    "",
    response_model=PlatformOptimizeResponse,
)
def optimize(request: PlatformOptimizeRequest):

    result = optimize_for_platform(
        request.content,
        request.platform,
    )

    return PlatformOptimizeResponse(
        optimized_content=result
    )