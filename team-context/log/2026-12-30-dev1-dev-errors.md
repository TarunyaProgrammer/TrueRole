# Fix errors shown when running the web app

- Who: Dev 1
- Branch / PR: `fix/web-dev-errors`

## Done

- `make dev` runs the API and web app together. "Failed to fetch" meant the API was not running
- `<body>` ignores attributes added by browser extensions, which caused a hydration warning

## Not done, or decided against

- "Failed to fetch" can still be logged while the API is off, by a browser extension that wraps `fetch`.
  The app itself handles it and shows "Backend offline"

## Mistakes and fixes

- none

## Next

- Use `require_admin` (Dev 3, PR #10) to protect `/ops`
