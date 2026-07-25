from urllib.parse import urlparse


def is_valid_url(url: str) -> bool:

    parsed = urlparse(url)

    return bool(parsed.scheme and parsed.netloc)


def looks_like_article(content: str) -> bool:

    if not content:
        return False

    normalized = " ".join(content.split())
    words = normalized.split()
    paragraphs = [line.strip() for line in content.splitlines() if line.strip()]

    if len(words) >= 25:
        return True

    if len(paragraphs) >= 2:
        return True

    return False