from abc import ABC, abstractmethod


class BasePublisher(ABC):
    @abstractmethod
    def publish(self, draft):
        """
        Publish a draft to a social media platform.
        """
        pass