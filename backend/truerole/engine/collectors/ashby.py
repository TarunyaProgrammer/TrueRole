"""Ashby public job-board connector. Owner: Dev 1. Target: Week 1."""

from truerole.engine.collectors.base import Collector
from truerole.engine.schema import RawListing


class AshbyCollector(Collector):
    source_key = "ashby"

    def fetch(self, board: str) -> list[RawListing]:
        raise NotImplementedError
