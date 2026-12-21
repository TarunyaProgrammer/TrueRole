"""SQLAlchemy models, one file per owner. Import every module here so Alembic sees it.

- sources.py   Dev 1: source registry, company registry, collection runs, link checks
- activity.py  Dev 1: activity events, reminders
- catalogue.py Dev 2: opportunities, revisions, validation results, review items, skills
- students.py  Dev 3: students, profiles, saves, applications, notes

Changing another owner's table needs the `contract` label and all three approvals.
"""

from truerole.models import activity, catalogue, sources, students  # noqa: F401
