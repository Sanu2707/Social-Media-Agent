class ScraperException(Exception):
    """Base exception for scraper."""
    pass


class DownloadException(ScraperException):
    """Raised when webpage download fails."""
    pass


class ExtractionException(ScraperException):
    """Raised when no readable content is extracted."""
    pass