from .linkedin import LinkedInPublisher
from .twitter import TwitterPublisher


def get_publisher(platform: str):
    platform = platform.lower()

    publishers = {
        "linkedin": LinkedInPublisher,
        "twitter": TwitterPublisher,
    }

    publisher = publishers.get(platform)

    if publisher is None:
        raise ValueError(
            f"Unsupported platform: {platform}"
        )

    return publisher()