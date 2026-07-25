import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

from app.core.logger import logger


class HTTPClient:

    def __init__(self):

        self.session = requests.Session()

        retry_strategy = Retry(
            total=3,
            backoff_factor=1,
            status_forcelist=[
                429,
                500,
                502,
                503,
                504,
            ],
        )

        adapter = HTTPAdapter(max_retries=retry_strategy)

        self.session.mount("http://", adapter)
        self.session.mount("https://", adapter)

        self.headers = {
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 "
                "(KHTML, like Gecko) "
                "Chrome/138.0.0.0 Safari/537.36"
            ),
            "Accept-Language": "en-US,en;q=0.9",
        }

    def get(self, url: str):

        logger.info(f"Downloading URL: {url}")

        response = self.session.get(
            url,
            headers=self.headers,
            timeout=20,
        )

        logger.info(f"Status Code: {response.status_code}")

        response.raise_for_status()

        return response.text