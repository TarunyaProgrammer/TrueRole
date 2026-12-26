"""Greenhouse public job-board connector. Owner: Dev 1."""

from truerole.engine.collectors.base import FetchError
from truerole.engine.collectors.http import JobBoardCollector
from truerole.engine.schema import RawListing

API_URL = "https://boards-api.greenhouse.io/v1/boards"


class GreenhouseCollector(JobBoardCollector):
    source_key = "greenhouse"

    def fetch(self, board: str) -> list[RawListing]:
        data = self._get_json(f"{API_URL}/{self._board_path(board)}/jobs", {"content": "true"})
        if not isinstance(data, dict):
            raise FetchError("greenhouse: unexpected response")
        listings = self._listings(data.get("jobs"), "absolute_url")
        meta = data.get("meta")
        total = meta.get("total") if isinstance(meta, dict) else None
        if total != len(listings):
            raise FetchError(f"greenhouse: got {len(listings)} jobs, board reports {total}")
        return listings
