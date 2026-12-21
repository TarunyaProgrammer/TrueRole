"""Greenhouse public job-board connector. Owner: Dev 1. Target: Week 1."""

from truerole.engine.collectors.base import Collector
from truerole.engine.schema import RawListing


class GreenhouseCollector(Collector):
    source_key = "greenhouse"

    def fetch(self, board: str) -> list[RawListing]:
        raise NotImplementedError
