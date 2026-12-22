# Library Books REST API

A small REST API that returns a list of books stored in PostgreSQL. Built with Node.js and Express.

## Tech stack

Node.js, Express 4, PostgreSQL, and node-postgres (`pg`).

## Getting started

You need Node.js 20.12 or later and PostgreSQL.

```bash
git clone https://github.com/katherine-vasquez/library-books-rest-api.git
cd library-books-rest-api
npm install
cp .env.example .env
```

Set `DATABASE_URL` in `.env` with your own user and password. Then create the database, load the sample books, and start the server:

```bash
createdb library
psql -d library -f db/setup.sql
npm run dev
```

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | API name and available endpoints |
| GET | `/api/books` | All books, ordered by year |

```bash
curl http://localhost:3000/api/books
```

Each book looks like this:

```json
{
  "id": 2,
  "title": "Don Quijote de la Mancha",
  "author": "Miguel de Cervantes",
  "year": 1605,
  "created_at": "2026-01-01T00:00:00.000Z"
}
```

## Project structure

```
server.js        Express app and startup
routes/books.js  Books endpoint
db/config.js     Database connection
db/setup.sql     Table and sample data
```

For a larger API with full create, read, update, and delete operations, tests, and documentation, see [blog-posts-rest-api](https://github.com/katherine-vasquez/blog-posts-rest-api).

## Author

Katherine Vásquez · [GitHub](https://github.com/katherine-vasquez)
