# Dev 1 implementation plan: Collection & Ops

Owner: @tarunyaprogrammer · Written Sat 26 Dec 2026 · Delivery Wed 20 Jan 2027

## 1. In simple terms

Your part is the delivery truck and the night watchman. The truck goes to company job boards on a timetable
and brings listings back. The watchman notices when a trip failed, when a job has closed, and tells students
and admins what needs attention. Dev 2 decides what a listing *means*; Dev 3 decides what students *see*.

## 2. What you own

`engine/collectors/` · `engine/jobs/` · `api/ops/` · `models/sources.py` · `models/activity.py` ·
`web/src/app/admin/dashboards/` · `docker-compose.yml` · `.github/workflows/`
(backend paths are under `backend/truerole/`)

Tables: `sources`, `companies`, `collection_runs`, `link_checks`, `activity_events`, `reminders`.
Routes: `GET /ops/sources`, `POST /ops/sources/{id}/pause`, `POST /ops/events`, `GET /ops/dashboards/{name}`.

## 3. Where things stand

- All three collectors raise `NotImplementedError`. `jobs/` is empty, the ops router has no routes, both model files are empty.
- No migrations exist. Nothing from Dev 2 or Dev 3 is on GitHub, although `schema.py` and tables were due 23 Dec.
- Week 1 ends tomorrow (Sun 27 Dec). Its demo needs listings in the database **in normalised form**, which needs Dev 2.
- The backend installs and its 3 tests pass locally on Python 3.14; CI uses 3.12. The database has not been set up.

## 4. Fix these first (they break the process, not the code)

Checked on the main repository, `itzshikharofficial12/truerole`, on 26 Dec.

| Problem | Effect | Action |
|---|---|---|
| Dev 2 and Dev 3 both map to one placeholder handle (CODEOWNERS TODO) | Wrong or missing reviewers | Put their real handles in. If the team is really two people, re-split the work now |
| `main` is unprotected | "Never push to main" is not enforced | Protect it: require a PR and passing CI. Self-approval is impossible, so decide who reviews whose PRs |
| CONTRIBUTING says each owner writes their own migrations; `migrations/env.py` says only Dev 2 does | Blocks or collides your first migration | Agree: you write yours, Dev 2 reviews |

## 5. Contract gaps to raise with the team

These are missing from the current design. Raise each one before building on it.

| # | Gap | Why it matters | Proposal | Needs |
|---|---|---|---|---|
| C1 | `RawListing` has no company or board | `Opportunity.organization` is required and job payloads do not reliably name the company. Missed-run expiry is also per board | Add `board` and `organization` to `RawListing` | All three |
| C2 | No defined way to hand raw listings to the pipeline; `raw_records` is Dev 2's table | Your runs have nowhere to store results | Dev 2 exposes `ingest(session, listings, run_id)` | Dev 2 |
| C3 | No way for your expiry job to close a listing; `opportunities` is Dev 2's | You must not write their table | Dev 2 exposes `expire(opportunity_id, reason)` and a query for published listings with URL and deadline | Dev 2 |
| C4 | No table records which listings each run saw | "Missing from two successful runs" cannot be computed | Add your own `run_listings (run_id, external_id)` | You; add to ARCHITECTURE |
| C5 | A job seen from two sources | It must not expire while one source still shows it | Dev 2 keeps the source-to-opportunity links and applies this rule inside `expire` | Dev 2 |
| C6 | Nobody owns the admin role check | `/ops` routes and dashboards would be public | Dev 3 provides `current_student` and `require_admin` dependencies | Dev 3 |
| C7 | No owner for Dockerfiles, deploy config or the staging host | Staging deploy is yours but undefined | Claim them; choose a host by Week 2 | All three |

## 6. What you can build now, with no one else

In this order.

### A. Setup (first)
`make setup && make db && make test`. Record anything that fails.

### B. Collectors (Week 1, overdue today or tomorrow)
- Shared HTTP helper: timeout, retry with backoff on timeouts, 429 and 5xx only, generic User-Agent.
- Endpoints (confirm against a live response when capturing fixtures):
  - Greenhouse: `boards-api.greenhouse.io/v1/boards/{board}/jobs?content=true`
  - Lever: `api.lever.co/v0/postings/{board}?mode=json` (paginated; EU boards use `api.eu.lever.co`)
  - Ashby: `api.ashbyhq.com/posting-api/job-board/{board}`
- `FetchError` on: non-200, timeout, invalid JSON, unexpected shape, failed page. A valid empty list is a success with zero.
- One bad item fails the run, so a partial result never looks complete.
- Tests with saved fixtures for success, empty, error and partial cases.

### C. Registry and company list
- Models in `sources.py`: `sources` (key, type, trust, schedule, active, last run), `companies` (name, source, board), `collection_runs` (source, board, status, counts, error, times), `run_listings` (C4).
- Seed file of companies hiring in India or remotely. Verify every board name against the live API before adding it. Start with 20 that work, then grow to about 100.

### D. Runner and scheduler
- A registry of collectors by `source_key`, so Dev 3's hackathon collectors plug in. Write a short how-to (this handoff was due 23 Dec).
- A `ListingSink` interface in `jobs/`, with a stub that writes to a local file until C2 lands.
- One command: `python -m truerole.engine.jobs --once`.
- APScheduler as its **own process**, not inside the API, so multiple API workers do not run every job twice. No overlapping runs per board.

### E. Ops API, CI and Docker
- `GET /ops/sources` and pause/resume. Keep them local-only until C6 lands.
- `POST /ops/events` with its table: allow-listed event types, size limits. Student id comes from the session, never the request body; leave it empty until C6 lands. No foreign keys to other owners' tables.
- Add a Postgres service and `alembic upgrade head` to CI.
- Backend and web Dockerfiles.

### F. Logic you can write and test against fakes
- Expiry rules (deadline, two missed successful runs, broken link).
- Link checker: only 404 and 410 count as broken; 403, 429, 5xx and timeouts are "unknown" and close nothing. Block private and loopback addresses, including after redirects (SSRF).
- Reminder de-duplication (unique key per student, application, kind and window) and signed, expiring, single-purpose tokens.

### G. Outside the code, start today
- Apply for WhatsApp Business API access (a Week 1 task with slow approval).
- Choose an email provider and a staging host.

## 7. What waits on others

| Your work | Needs | From | Planned date | Meanwhile |
|---|---|---|---|---|
| Listings stored raw and normalised | `ingest`, `raw_records`, normaliser, `board`/`organization` (C1, C2) | Dev 2 | 23 Dec (late) | File sink |
| Expiry closing real listings | `opportunities`, `expire`, listing query (C3, C5) | Dev 2 | Week 2 | Fake repository in tests |
| Weekly link check on real data | Published listings with apply URLs | Dev 2 | Week 2 | Test URLs |
| Protected `/ops` and dashboards | `require_admin` (C6) | Dev 3 | Week 1 login task | Local only, never deployed open |
| Events tied to students | `current_student`; web app calling `/ops/events` | Dev 3 | API by 5 Jan | Endpoint with anonymous events |
| Reminders | Student contact, opt-in preference, `applications` shape | Dev 3 | Shape by 6 Jan | De-dupe and token logic |
| One-tap updates | Outcome page and update endpoint; outcome events | Dev 3 | Events by 13 Jan | Publish token format by 11 Jan |
| Quality, recommendation and outcome dashboards | Validation results, recs data, application stages | Dev 2, Dev 3 | Week 4 | Collection-health dashboard first |
| New settings, libraries, make targets | `config.py`, `.env.example`, `pyproject.toml`, `Makefile` are shared | All | As needed | Small separate PRs |

## 8. Schedule

| Week | Your deliverables | Done when |
|---|---|---|
| 1 (to 27 Dec) | A, B, C, D, WhatsApp application, raise §4 and §5 | One command fetches real listings from all three boards; failures are recorded as failures. Database storage of listings slips unless Dev 2 delivers |
| 2 (28 Dec–3 Jan) | Expiry, link checker, source health and pause, more companies, CI database | All three expiry rules tested, pass and fail |
| 3 (4–10 Jan) | `/ops/events` (by 5 Jan), email setup, reminder and WhatsApp templates | Events recorded from the web app |
| 4 (11–17 Jan) | Reminders, one-tap links (format by 11 Jan), dashboards, staging deploy | Reminder arrives once and opens the right page; staging runs end to end |
| 18–19 Jan | Bugs only; check that failed runs close nothing | |

Pull Docker staging forward into Week 2 if you can. A first deploy during Week 4 leaves no room to recover.

## 9. PR order (each under about 400 lines)

1. `feat(collectors)`: HTTP helper and Greenhouse with fixtures
2. `feat(collectors)`: Lever and Ashby
3. `feat(models)`: source registry tables and migration
4. `feat(jobs)`: runner, sink, company seed
5. `feat(jobs)`: scheduler
6. `ci(infra)`: Postgres in CI
7. `feat(ops)`: source health and pause
8. `feat(jobs)`: expiry and link checks
9. `feat(ops)`: activity events
10. `feat(jobs)`: reminders and tokens
11. `feat(admin)`: dashboards
12. `chore(infra)`: Dockerfiles and staging

## 10. Key decisions

| Decision | Why | Tradeoff | Alternative | Why rejected |
|---|---|---|---|---|
| Sink interface between runner and pipeline | Lets you ship without Dev 2 | One temporary stub to remove | Write `raw_records` yourself | Breaks ownership and collides migrations |
| Scheduler as a separate process | No duplicate jobs | One more service to deploy | Run inside FastAPI | Duplicates with several workers |
| Closing listings only through Dev 2's function | One owner of listing state and history | Depends on Dev 2 | Update `opportunities` directly | Bypasses reason logging (rule 7) |
| One-tap link opens a page that then submits | Mail scanners open links automatically | One extra tap | Update on link open | Records outcomes the student never chose |

## 11. Risks

- Dev 2 is the critical path for Weeks 1 and 2. If `ingest` is not there by Mon 28 Dec, agree who writes it.
- Most job boards are not India-focused; 100 useful companies is research work, not coding. Start early.
- WhatsApp may not be approved in time: launch with email.
- The repo is public: never commit keys, phone numbers or real student data.
