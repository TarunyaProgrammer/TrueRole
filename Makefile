.PHONY: setup db dev api web test lint migrate

setup:          ## Install backend and web dependencies
	cd backend && python3 -m venv .venv && .venv/bin/pip install -e ".[dev]"
	cd web && npm install

db:             ## Start Postgres
	docker compose up -d db

migrate:        ## Apply database migrations
	cd backend && .venv/bin/alembic upgrade head

dev:            ## Run the API and the web app together (Ctrl+C stops both)
	$(MAKE) -j2 api web

api:            ## Run the API on :8000
	cd backend && .venv/bin/uvicorn truerole.main:app --reload

web:            ## Run the web app on :3000
	cd web && npm run dev

test:           ## Run all tests
	cd backend && .venv/bin/pytest

lint:           ## Run all linters (same as CI)
	cd backend && .venv/bin/ruff check . && .venv/bin/ruff format --check .
	cd web && npm run lint
