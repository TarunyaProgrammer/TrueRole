# TrueRole backend

FastAPI app (`truerole/main.py`) plus the opportunity engine (`truerole/engine/`).

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
uvicorn truerole.main:app --reload   # http://localhost:8000/docs
pytest
ruff check . && ruff format --check .
alembic upgrade head                 # needs Postgres (docker compose up -d db)
```

Ownership: see the repo-root `docs/CONTRIBUTING.md` (section "Who owns what").
