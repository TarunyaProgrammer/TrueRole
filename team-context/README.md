# Team context

The shared memory of this project, for all three developers and any AI coding agent. It records what was
done, what was decided (including what we chose **not** to do) and what went wrong.

The plans in `docs/` say what we intend to do. This folder says what actually happened.

## Before you start work

Read, in this order:

1. The three files in [status/](status/): where each area stands.
2. [DECISIONS.md](DECISIONS.md): do not redo or reverse these without talking to the team.
3. [MISTAKES.md](MISTAKES.md): do not repeat these.
4. Recent entries in [log/](log/) for the area you are touching.

## Before you commit

1. Add one new file in `log/` named `YYYY-MM-DD-devN-short-topic.md`, using the template below.
2. Update your own `status/dev-N.md`. Never edit another developer's status file.
3. Add a row to `DECISIONS.md` or `MISTAKES.md` if this change produced one.

Commit these with the change they describe, so they arrive in the same PR.

## Log entry template

```markdown
# Short title

- Who: Dev N
- Branch / PR:

## Done

## Not done, or decided against

## Mistakes and fixes

## Next
```

## Rules

- Short and factual. Write "none" rather than leaving a section out.
- Only record what you checked. If something is unknown, say so.
- Do not rewrite old log entries. If one turns out to be wrong, say so in a new one.
- This repo is public: no secrets, personal data or real student data.
