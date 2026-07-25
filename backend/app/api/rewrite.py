from fastapi import APIRouter

from app.schemas.rewrite import (
    RewriteRequest,
    RewriteResponse,
)

from app.services.rewrite_service import rewrite_content

router = APIRouter(
    prefix="/api/rewrite",
    tags=["Rewrite"],
)


@router.post(
    "",
    response_model=RewriteResponse,
)
def rewrite(request: RewriteRequest):

    rewritten = rewrite_content(
        request.content,
        request.tone,
    )

    return RewriteResponse(
        rewritten_content=rewritten
    )