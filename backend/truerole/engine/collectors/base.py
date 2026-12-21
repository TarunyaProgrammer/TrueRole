"""Interface every collector implements. Owner: Dev 1.

Dev 3's hackathon sources in engine/events_sources/ implement the same interface.
"""

from abc import ABC, abstractmethod

from truerole.engine.schema import RawListing


class FetchError(Exception):
    """The fetch failed or was partial. The pipeline must NOT treat this as 'closed'."""


class Collector(ABC):
    source_key: str

    @abstractmethod
    def fetch(self, board: str) -> list[RawListing]:
        """Return every listing currently on `board`.

        Raise FetchError on any failure or partial result; never return an empty
        list to mean "something went wrong".
        """
