from newspaper import Article

from app.core.logger import logger


def extract_metadata(url: str):

    logger.info("Extracting metadata")

    article = Article(url)

    article.download()

    article.parse()

    logger.info("Metadata extracted successfully")

    return {
        "title": article.title,
        "author": ", ".join(article.authors) if article.authors else None,
        "publish_date": (
            article.publish_date.strftime("%Y-%m-%d")
            if article.publish_date
            else None
        ),
        "image": article.top_image,
        "description": article.meta_description,
        "keywords": article.meta_keywords,
    }