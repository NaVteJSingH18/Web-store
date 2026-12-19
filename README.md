# Project Store (Working Title)

A centralized project discovery and learning platform built with the MERN stack. Instead of social metrics like likes or rankings, the focus is on helping students and developers explore real projects, understand how they were built, and learn from their architecture and guides.

## Tech Stack

- **Frontend:** React, Vite, React Router, Tailwind CSS
- **Backend:** Node.js, Express.js, Mongoose (MongoDB Atlas)
- **Auth & Validation:** `bcrypt`, `express-validator` (in progress)

## Project Structure

```text
store/
├── client/   # React + Vite frontend
├── server/   # Express + Mongoose API
└── docs/     # Product notes, architecture, engineering decisions, roadmap
```

## Local Setup

1. Configure environment variables:
   - Copy `server/.env.example` to `server/.env` and add your `MONGO_URI`.
2. Install dependencies and start the backend:
   ```bash
   cd server
   npm install
   npm run dev
   ```
3. Install dependencies and start the frontend:
   ```bash
   cd client
   npm install
   npm run dev
   ```

## Current Status

- Foundation setup complete (Express server, MongoDB Atlas connection, health check, React + Vite + Tailwind shell with `/api` proxy).
- Auth module in progress (`User` schema and `POST /api/auth/register` implemented).
