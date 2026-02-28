---
trigger: always_on
---

Use Red/Green TDD when writing code
Run tests before starting any task

- Run backend tests: `cd backend && go test ./...`
- Run frontend tests: `cd frontend && npm test`

Check if there are any relevant agents skills in .agent/skills that could be used for implementation in Planning mode

At end of session:

- Update memory of the project if there are any relevant learnings

## Tech Stack

Frontend: React+Vite
Backend: Go
Database: Postgres

## Running the Application

You can start the entire full-stack application (Frontend, Backend, and Database) with a single command from the project root:

```bash
docker-compose up -d --build
```
