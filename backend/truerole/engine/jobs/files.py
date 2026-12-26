"""Saves a run to local files. Owner: Dev 1. Stand-in until listings go to the database."""

from datetime import UTC, datetime
from pathlib import Path

from pydantic import TypeAdapter

from truerole.engine.jobs.companies import Company
from truerole.engine.jobs.runner import Result
from truerole.engine.schema import RawListing

_LISTINGS = TypeAdapter(list[RawListing])
_RESULTS = TypeAdapter(list[Result])


class FileSink:
    """One folder per run: a file per successful board, plus summary.json."""

    def __init__(self, root: Path) -> None:
        root.mkdir(parents=True, exist_ok=True)
        # Collected data must never be committed, wherever the folder is.
        (root / ".gitignore").write_text("*\n")
        self.folder = root / datetime.now(UTC).strftime("%Y%m%dT%H%M%S.%fZ")
        self.folder.mkdir()

    def __call__(self, company: Company, listings: list[RawListing]) -> None:
        path = self.folder / f"{company.source}-{company.board}.json"
        path.write_bytes(_LISTINGS.dump_json(listings))

    def write_summary(self, results: list[Result]) -> None:
        (self.folder / "summary.json").write_bytes(_RESULTS.dump_json(results, indent=2))
