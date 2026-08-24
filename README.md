# Tasks

A small full-stack **Tasks** app used to scaffold and validate a Cloud Agent
development environment end to end.

- **Web** — React + Vite + TypeScript single-page app (`web/`)
- **Server** — Express + TypeScript REST API with an in-memory store (`server/`)
- Managed as npm **workspaces** from the repository root

## Prerequisites

- Node.js >= 20 (the repo is developed against Node 22)
- npm >= 10

## Getting started

```bash
npm install        # install all workspace dependencies
npm run dev        # start the API (:3001) and web dev server (:5173) together
```

Open http://localhost:5173. The Vite dev server proxies `/api/*` to the API on
port `3001`, so no extra configuration is needed.

## Common commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Run the API and web dev server concurrently |
| `npm run build` | Type-check + build the server and the web bundle |
| `npm run start` | Run the compiled API from `server/dist` |
| `npm run typecheck` | Type-check both workspaces |
| `npm test` | Run the server test suite (Vitest + Supertest) |
| `npm run lint` | Lint the whole repo with ESLint |

## API

Base URL: `http://localhost:3001`

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health/uptime probe |
| `GET` | `/api/tasks` | List tasks |
| `POST` | `/api/tasks` | Create a task (`{ "title": string }`) |
| `PATCH` | `/api/tasks/:id/toggle` | Toggle a task's done state |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## Cloud Agent environment

`.cursor/environment.json` defines the Cloud Agent setup:

- `install`: `npm install`
- `terminals`: the `server` and `web` dev servers
- `ports`: `5173` (web) and `3001` (api)
