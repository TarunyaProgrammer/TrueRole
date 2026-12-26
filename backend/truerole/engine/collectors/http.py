"""Shared fetching for job-board collectors. Owner: Dev 1."""

import re
import time
from collections.abc import Callable
from datetime import UTC, datetime
from typing import Any

import httpx
from pydantic import ValidationError

from truerole.engine.collectors.base import Collector, FetchError
from truerole.engine.schema import RawListing

USER_AGENT = "TrueRole-collector/0.1"
TIMEOUT_SECONDS = 30.0
MAX_ATTEMPTS = 3
BACKOFF_SECONDS = 1.0

# Board names go into a URL path, so nothing that could change the path or host is allowed.
BOARD_NAME = re.compile(r"[A-Za-z0-9][A-Za-z0-9._-]*")


class JobBoardCollector(Collector):
    """Base for collectors that read JSON from a public job-board API."""

    def __init__(
        self, client: httpx.Client | None = None, sleep: Callable[[float], None] = time.sleep
    ) -> None:
        self._client = client or httpx.Client(
            timeout=TIMEOUT_SECONDS, headers={"User-Agent": USER_AGENT}
        )
        self._sleep = sleep

    def _board_path(self, board: str) -> str:
        if not BOARD_NAME.fullmatch(board):
            raise FetchError(f"{self.source_key}: invalid board name {board!r}")
        return board

    def _get_json(self, url: str, params: dict[str, Any] | None = None) -> Any:
        """GET `url`, retrying only failures that may pass: network errors, 429 and 5xx."""
        for attempt in range(1, MAX_ATTEMPTS + 1):
            try:
                response = self._client.get(url, params=params)
            except httpx.TransportError as error:
                problem = f"{type(error).__name__} on {url}"
            else:
                if response.status_code == 200:
                    try:
                        return response.json()
                    except ValueError as error:
                        raise FetchError(f"invalid JSON from {url}") from error
                problem = f"HTTP {response.status_code} from {url}"
                if response.status_code != 429 and response.status_code < 500:
                    raise FetchError(problem)
            if attempt < MAX_ATTEMPTS:
                self._sleep(BACKOFF_SECONDS * 2 ** (attempt - 1))
        raise FetchError(f"{problem} after {MAX_ATTEMPTS} attempts")

    def _listings(self, jobs: Any, url_field: str) -> list[RawListing]:
        """Wrap each job untouched. One bad job fails the whole board."""
        if not isinstance(jobs, list):
            raise FetchError(f"{self.source_key}: expected a list of jobs")
        fetched_at = datetime.now(UTC)
        listings = []
        for job in jobs:
            if not isinstance(job, dict) or job.get("id") in (None, ""):
                raise FetchError(f"{self.source_key}: job without an id")
            try:
                listings.append(
                    RawListing(
                        source_key=self.source_key,
                        external_id=str(job["id"]),
                        url=job.get(url_field),
                        fetched_at=fetched_at,
                        payload=job,
                    )
                )
            except ValidationError as error:
                raise FetchError(f"{self.source_key}: job {job['id']} has no usable URL") from error
        return listings
