# Technical Architecture

We're building this as a straightforward **MERN modular monolith** in JavaScript (ES6+), split cleanly into `client/` and `server/` inside one repository.

## Tech stack

- **Frontend:** React, Vite, React Router, Tailwind CSS + CSS design tokens
- **Backend:** Node.js, Express.js (ES Modules)
- **Database:** MongoDB Atlas with Mongoose
- **Auth & validation (so far):** `bcrypt` and `express-validator` (wired up for registration; JWT in `HttpOnly` cookies and `cookie-parser` will be added next)
- **Planned later:** `Multer` + `Cloudinary` for screenshots and icons

## Repository layout

text
store/
├── docs/          # Product, architecture, decision, and roadmap notes
├── client/        # React + Vite frontend
└── server/        # Express + Mongoose API


Inside `server/src/`, code is organized by responsibility (`config/`, `models/`, `controllers/`, `routes/`, `validators/`, `middleware/`, `utils/`) rather than over-splitting into unnecessary wrapper layers.

## Request flow & environment setup

In development, Vite runs the frontend (default port `5173`, or another port if occupied) and proxies `/api/*` requests to Express (`http://localhost:5000` by default, configurable via `VITE_API_TARGET`). Keeping requests on one origin in dev—and planning same-origin hosting in production—keeps `HttpOnly` cookie handling clean.

Express runs a standard pipeline: `cors` (with `credentials: true`) → `express.json()` (capped at `100kb`) → route handlers (`/api/health`, `/api/auth/register`) → 404 handler → centralized `errorHandler`. Validation errors, malformed JSON, and MongoDB `E11000` duplicate-key errors all return a consistent `{ success: false, error: { code, message, details? } }` shape.

## Current data model (`User`)

Implemented in `server/src/models/User.js`:
- Core identity: `name`, `username` (lowercase unique), `email` (lowercase unique, kept private), `passwordHash` (`select: false`)
- Access & lifecycle: `role` (`contributor` | `admin`), `accountStatus` (`active` | `suspended`), `tokenVersion` (integer counter for invalidating older JWTs)
- Optional public profile: `bio`, `institution`, `githubUrl` (restricted to `github.com`), `portfolioUrl` (`http`/`https`)
- Indexes: unique indexes on `email` and `username` (admin filtering indexes are deferred until the admin milestone)
