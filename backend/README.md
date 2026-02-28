# Backend - TradeJournal

Built with Go 1.23, the Gin HTTP framework, and GORM.

## Prerequisites

- Go 1.23+
- A running PostgreSQL instance (You can start just the database using `docker-compose up -d db` from the project root).

## Setup

Download the required Go modules:

```bash
go mod tidy
```

## Environment Variables

Create a `.env` file in this directory based on your database configuration. An example `.env` layout:

```env
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=gredin
DB_PORT=5432
JWT_SECRET=super_secret_jwt_key_please_change
PORT=8080
```

## Running the Server

Start the Go application natively:

```bash
go run main.go
```

The API will be available at `http://localhost:8080`.
