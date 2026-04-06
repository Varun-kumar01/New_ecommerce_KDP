# Kiddy Palace Ecommerce Starter

Production-ready starter template for a scalable ecommerce web application.

## Tech Stack

- Frontend: React (Vite), Tailwind CSS, React Router, Zustand, Axios
- Backend: Node.js, Express, JWT auth
- Database: MySQL (`mysql2`)

## Project Structure

```text
frontend/
  src/
    components/
    hooks/
    layouts/
    pages/
    routes/
    services/
    store/
    utils/
backend/
  config/
  controllers/
  middleware/
  models/
  routes/
  services/
```

## Setup

### 1) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

### 2) Backend

```bash
cd backend
cp .env.example .env
npm install
```

Create database and seed data:

```bash
mysql -u root -p < schema.sql
```

Run backend:

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

## Starter Features

- Simple responsive homepage (header, navbar, hero, product grid placeholder, footer)
- Single login page for both user/admin
- Frontend role redirect:
  - `admin` -> `/admin`
  - `user` -> `/`
- Protected frontend route: `/admin`
- JWT login API: `POST /api/auth/login`
- Admin-only backend route: `GET /api/admin/dashboard`
- Public products API: `GET /api/products`
- Centralized error handling and modular folder structure

## API Contract

### `POST /api/auth/login`

Request body:

```json
{
  "email": "admin@kiddypalace.com",
  "password": "Password@123"
}
```

Response:

```json
{
  "token": "jwt-token",
  "user": {
    "id": 1,
    "email": "admin@kiddypalace.com",
    "role": "admin"
  }
}
```

## Notes

- Keep real secrets only in `.env` files (never commit them).
- Replace seeded passwords and `JWT_SECRET` before production.
- This template is intentionally minimal and ready for feature expansion.
