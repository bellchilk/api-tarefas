# Task Management REST API

A RESTful API for task management built with Node.js, Express, TypeScript,
Prisma ORM and PostgreSQL — fully containerized with Docker.

---

## Overview

Provides a clean CRUD interface for managing tasks, with input validation,
structured error handling, and a containerized setup that runs with a single
command. Built to practice backend development with a typed, production-closer
stack.

---

## Tech Stack

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat&logo=prisma&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)

---

## Getting Started

### With Docker (recommended)

```bash
git clone https://github.com/bellchilk/api-tarefas.git
cd api-tarefas
cp .env.example .env
docker-compose up --build
```

The API will be available at `http://localhost:3000`.

### Local development

```bash
npm install
docker-compose up db        # spin up only the database
npx prisma migrate dev
npx prisma generate
npm run dev
```

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/tarefas` | List all tasks |
| `GET` | `/tarefas/:id` | Get task by ID |
| `POST` | `/tarefas` | Create a new task |
| `PUT` | `/tarefas/:id` | Update a task |
| `DELETE` | `/tarefas/:id` | Delete a task |

**POST / PUT request body:**
```json
{
  "title": "Task title",
  "description": "Optional description",
  "done": false
}
```

`title` is required and must be at least 3 characters.

**Error responses:**

| Status | Meaning |
|---|---|
| `404` | Task not found |
| `409` | Conflict (e.g. duplicate title) |
| `500` | Internal server error |

---

## Project Structure

```
src/
├── app.ts
├── server.ts
├── controllers/
│   └── tarefaController.ts
├── infra/
│   └── prisma.ts
├── middlewares/
│   └── errorHandler.ts
└── routes/
    └── tarefasRoutes.ts
prisma/
├── schema.prisma
└── migrations/
```

---

## Key Concepts Practiced

- REST API design with Express and TypeScript
- Database modeling and migrations with Prisma ORM
- PostgreSQL integration via containerized environment
- Input validation and structured error handling
- Docker and Docker Compose for local development setup

---

## Contributing

```bash
git checkout -b feature/your-feature
git commit -m "add: your feature description"
git push origin feature/your-feature
# open a Pull Request
```
