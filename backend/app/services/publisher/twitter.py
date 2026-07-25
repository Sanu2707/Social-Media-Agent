from datetime import datetime
import uuid

from .base import BasePublisher


class TwitterPublisher(BasePublisher):

    def publish(self, draft):
        return {
            "platform": "twitter",
            "status": "published",
            "platform_post_id": f"TW-{uuid.uuid4().hex[:10]}",
            "published_at": datetime.utcnow(),
        }