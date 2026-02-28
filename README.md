# Gredin (TradeJournal) Clone

A complete full-stack trading journal application inspired by Gredin.

## Architecture

- **Frontend**: React 19, Vite, Tailwind CSS v4, shadcn/ui.
- **Backend**: Golang (Gin), PostgreSQL, GORM, JWT Authentication.
- **Database**: Postgres 15.

## Getting Started

### Using Docker Compose (Recommended)

You can start the entire full-stack application (Frontend, Backend, and Database) with a single command from the project root:

```bash
docker-compose up -d --build
```

Access the applications:

- **Frontend UI**: http://localhost:5173
- **Backend API**: http://localhost:8080

To stop the application:

```bash
docker-compose down
```

### Local Development Reference

If you prefer to run the services individually without Docker (e.g. for development), see the respective READMEs:

- [Frontend Instructions](./frontend/README.md)
- [Backend Instructions](./backend/README.md)
