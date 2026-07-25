import time

from app.core.logger import logger
from app.models.article import Article

from app.services.scraper.http_client import HTTPClient

from app.services.scraper.extractor import (
    extract_with_bs4,
    extract_with_trafilatura,
)

from app.services.scraper.metadata import extract_metadata

from app.services.scraper.validators import looks_like_article

from app.services.scraper.exceptions import (
    DownloadException,
    ExtractionException,
)

client = HTTPClient()


def scrape_article(url: str):

    start = time.time()

    try:

        html = client.get(url)

    except Exception as e:

        logger.error(str(e))

        raise DownloadException(str(e))

    logger.info("Trying Trafilatura extraction")

    content = extract_with_trafilatura(html)

    if not looks_like_article(content):

        logger.warning("Trafilatura failed. Trying BeautifulSoup.")

        content = extract_with_bs4(html)

    if not looks_like_article(content):

        raise ExtractionException(
            f"Unable to extract readable content from {url}"
        )

    logger.info("Extracting metadata")

    metadata = extract_metadata(url)

    article = Article(

        title=metadata.get("title") or "Untitled",

        author=metadata.get("author"),

        publish_date=metadata.get("publish_date"),

        image=metadata.get("image"),

        description=metadata.get("description"),

        keywords=metadata.get("keywords") or [],

        content=content,

        source_url=url,
    )

    logger.info(
        f"Scraping completed in {time.time() - start:.2f} seconds"
    )

    return article