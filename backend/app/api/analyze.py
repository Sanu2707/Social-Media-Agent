from fastapi import APIRouter, HTTPException
import traceback

from app.schemas.url_schema import URLRequest
from app.services.scraper.scraper import scrape_article
from app.services.ai_service import analyze_article
from app.schemas.regenerate_schema import RegenerateRequest
from app.services.ai_service import regenerate_section
from app.services.scraper.exceptions import DownloadException, ExtractionException

router = APIRouter()


@router.post("/analyze")
def analyze_url(request: URLRequest):

    try:

        # Scrape the article
        article = scrape_article(str(request.url))

        if article is None:
            raise HTTPException(
                status_code=404,
                detail="No readable article found."
            )

        # Generate AI analysis
        analysis = analyze_article(article)

        return {
            "success": True,
            "article": article.model_dump(),   # Convert Pydantic model to JSON
            "analysis": analysis.model_dump()  # Convert Pydantic model to JSON
        }

    except HTTPException:
        raise

    except (DownloadException, ExtractionException) as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        ) from e

    except Exception as e:

        print("=" * 80)
        print("BACKEND ERROR")
        traceback.print_exc()
        print("=" * 80)

        message = str(e)
        if "503" in message or "UNAVAILABLE" in message or "RESOURCE_EXHAUSTED" in message:
            raise HTTPException(
                status_code=503,
                detail="The AI service is temporarily unavailable. Please try again in a few moments."
            ) from e

        raise HTTPException(
            status_code=500,
            detail=message
        ) from e
@router.post("/regenerate")
def regenerate(request: RegenerateRequest):

    try:

        output = regenerate_section(
            request.article,
            request.section
        )

        return {

            "section": request.section,

            "content": output

        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )