# Comm-Website (frontend + backend)

Quick local setup and run instructions for the frontend (Vite + React) and backend (Node + Express + SQLite).

Backend

1. Open a terminal and start the server:

```bash
cd server
npm install
npm run start
```

The server listens on the `PORT` defined in `server/.env` (default 4001). API endpoints are under `/api/*`.

Frontend

1. From project root:

```bash
npm install
npm run dev
```

2. Open http://localhost:5173

Notes

- API base URL for the frontend is set via `VITE_API_URL` in the project root `.env`.
- Seed products use placeholder images; replace or add images into `public/assets` if desired.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
