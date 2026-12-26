# TrueRole: agent guide

For any AI coding agent working in this repo. The docs are the source of truth; this is the short version.

Read first: [docs/PLAN.md](docs/PLAN.md) · [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) ·
[docs/CONTRIBUTING.md](docs/CONTRIBUTING.md). For anything under `web/`, also [web/AGENTS.md](web/AGENTS.md).

## Shared context (required)

[team-context/](team-context/README.md) is the shared memory of this project: what was done, what was decided
(including what we chose not to do) and what went wrong.

- **Before starting:** read `team-context/status/`, `DECISIONS.md`, `MISTAKES.md` and recent `log/` entries.
- **Before committing:** add a `log/` entry, update your own status file, and record any new decision or
  mistake. Follow [team-context/README.md](team-context/README.md).

## Product rules (never break these)

1. Only allowed sources: public APIs, permitted feeds, admin imports. No scraping LinkedIn, or Unstop without written permission.
2. Unknown stays unknown (`None`). Never guess.
3. A failed or partial fetch never closes a listing. Collectors raise `FetchError`, never return `[]` for a failure.
4. Clicking "Apply" is not "applied"; the student confirms.
5. Eligibility before ranking.
6. Students see only their own data; staff see totals.
7. Every publish or hold decision is stored with its reason.

## Ownership

Find out which developer you are working for, and change only that area. See `.github/CODEOWNERS` and
CONTRIBUTING §1. Shared files (`engine/schema.py`, `migrations/`, `docs/`, the router list in `main.py`)
need agreement: propose a contract change before editing. For another owner's area, ask; don't edit.

## Code

- Python 3.12+, FastAPI, SQLAlchemy 2, Alembic. Type hints on every function; Pydantic at API boundaries.
- Read config from `truerole.config.settings`. Add new variables to `.env.example`.
- Next.js App Router, TypeScript, Tailwind. All backend calls go through `web/src/lib/api.ts`.
- Tests for new logic, pass and fail cases for pipeline rules. No real network calls in tests; use fixtures.
- One Alembic head. Never edit a merged migration.
- No secrets or real student data in the repo.

## Git

Never push to `main`. One task, one branch (`type/area-description`), one PR, Conventional Commits with a
scope. Rebase on `main`; don't merge it in.

## Verify

```bash
make lint && make test
```
