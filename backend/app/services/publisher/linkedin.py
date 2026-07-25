from datetime import datetime
import uuid

from .base import BasePublisher


class LinkedInPublisher(BasePublisher):

    def publish(self, draft):
        return {
            "platform": "linkedin",
            "status": "published",
            "platform_post_id": f"LI-{uuid.uuid4().hex[:10]}",
            "published_at": datetime.utcnow(),
        }