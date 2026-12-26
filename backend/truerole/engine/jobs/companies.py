"""The company list: which companies we collect from, and on which job board. Owner: Dev 1.

Every board in companies.json answered and had at least one India-located job when added.
A file for now; it moves to the `companies` table once migrations are agreed.
"""

from pathlib import Path

from pydantic import BaseModel, ConfigDict, Field, TypeAdapter

from truerole.engine.collectors.http import BOARD_NAME

COMPANIES_FILE = Path(__file__).with_name("companies.json")


class Company(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)

    name: str = Field(min_length=1)
    source: str
    # Also used in output file names, so it is checked here as well as by the collector.
    board: str = Field(pattern=f"^{BOARD_NAME.pattern}$")


def load_companies(path: Path = COMPANIES_FILE) -> list[Company]:
    companies = TypeAdapter(list[Company]).validate_json(path.read_bytes())
    keys = [(c.source, c.board) for c in companies]
    duplicates = sorted({k for k in keys if keys.count(k) > 1})
    if duplicates:
        raise ValueError(f"duplicate boards in {path.name}: {duplicates}")
    return companies
