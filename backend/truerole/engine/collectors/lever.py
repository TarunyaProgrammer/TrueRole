"""Lever public job-board connector. Owner: Dev 1. Global boards only, not EU ones."""

from truerole.engine.collectors.base import FetchError
from truerole.engine.collectors.http import JobBoardCollector
from truerole.engine.schema import RawListing

API_URL = "https://api.lever.co/v0/postings"
PAGE_SIZE = 100
MAX_PAGES = 50


class LeverCollector(JobBoardCollector):
    source_key = "lever"

    def fetch(self, board: str) -> list[RawListing]:
        url = f"{API_URL}/{self._board_path(board)}"
        jobs: list = []
        for page in range(MAX_PAGES):
            params = {"mode": "json", "limit": PAGE_SIZE, "skip": page * PAGE_SIZE}
            batch = self._get_json(url, params)
            if not isinstance(batch, list):
                raise FetchError("lever: unexpected response")
            jobs.extend(batch)
            if len(batch) < PAGE_SIZE:
                return self._listings(jobs, "hostedUrl")
        raise FetchError(f"lever: more than {MAX_PAGES} pages")
