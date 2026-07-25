import trafilatura
from bs4 import BeautifulSoup

from app.core.logger import logger


def extract_with_trafilatura(html: str):
    logger.info("Trying Trafilatura extraction")

    content = trafilatura.extract(html)

    if content:
        logger.info("Trafilatura extraction successful")
    else:
        logger.warning("Trafilatura extraction failed")

    return content


def extract_with_bs4(html: str):
    logger.info("Trying BeautifulSoup extraction")

    soup = BeautifulSoup(html, "lxml")

    preferred = soup.select_one("article, main, section") or soup

    lines = []
    for tag in preferred.select("p, li, h1, h2, h3"):
        text = tag.get_text(" ", strip=True)
        if text and len(text.split()) >= 3:
            lines.append(text)

    content = "\n".join(lines)

    if not content:
        content = "\n".join(
            part.get_text(" ", strip=True)
            for part in soup.find_all(["p", "li"])
            if part.get_text(" ", strip=True)
        )

    if content:
        logger.info("BeautifulSoup extraction successful")
    else:
        logger.warning("BeautifulSoup extraction failed")

    return content