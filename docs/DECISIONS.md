# Engineering Decisions

Notes on the major choices we've made so far, why we picked them, what we passed on, and the trade-offs involved.

---

## 1. Sticking with MERN (JavaScript ES6+) instead of TypeScript + PostgreSQL
Earlier we considered TypeScript, PostgreSQL, and Drizzle ORM. On paper, Postgres fits many-to-many project tags and relational filtering really well—but I'm still building fluency with MERN, and learning TypeScript, SQL migrations, and a new ORM all at the same time would mean shipping code I can't comfortably debug or explain on my own.

Sticking with JavaScript, Express, React, and MongoDB lets us go deeper into schema design, indexing, aggregation pipelines, and API security in a stack I actually understand. The main trade-off is that MongoDB won't enforce foreign keys or let `$text` search across referenced tag collections out of the box, so we'll have to handle referential consistency and denormalized search keywords deliberately in our Mongoose models and controllers.

## 2. Modular monolith over microservices and extra infrastructure
A single Express backend and React SPA is plenty for this product. Adding Redis, message queues, GraphQL, Kubernetes, or a separate search engine like Elasticsearch right now would only create sync bugs and deployment headaches for zero real user benefit. If search or traffic ever outgrows MongoDB Atlas later, we can revisit those tools with actual numbers to justify them.

## 3. JWT stored in HttpOnly cookies (plus `tokenVersion`)
Storing JWTs in `localStorage` makes them easy to steal if an XSS bug ever slips in, so we're putting the JWT in an `HttpOnly`, `SameSite` cookie and keeping dev/prod requests same-origin (via Vite proxy in dev).

The catch with plain JWTs is that clearing a cookie in the browser doesn't revoke a token someone already copied, and a banned user's token would keep working until it expires. To fix that without adding Redis, `User` has a `tokenVersion` integer and `accountStatus`. When `authenticate` middleware is wired up, it will do one fast indexed `User.findById` lookup to check both `accountStatus === 'active'` and `tokenVersion`. That trades pure statelessness for immediate revocation and account suspension. (We'll also address CSRF considerations when login/cookies are implemented.)

## 4. Separating Express liveness from MongoDB readiness in `/api/health`
In `GET /api/health`, the server reports `server.ready` separately from `database.ready` (`not_configured` / `disconnected` / `connected`). That way, during local development you can immediately tell whether Express failed to boot or whether `MONGO_URI` / Atlas IP allowlisting is the problem. In production, missing `MONGO_URI` still fails startup immediately.

## 5. Enforcing `bcrypt`'s 72-byte password cap and handling `E11000`
`bcrypt` quietly ignores any password bytes past 72 UTF-8 bytes, so our registration validator explicitly rejects passwords over 72 bytes instead of giving users a false sense of security. We also check `User.findOne` before creating a user for friendly errors, and catch MongoDB's `E11000` duplicate-key error in `errorHandler` in case two identical requests race past `findOne` at the same time.

## 6. CSS and Tailwind first for UI motion
We want subtle, responsive microinteractions (loading skeletons, inline validation feedback, copy states, smooth filter updates) without slowing down pages or turning the app into a gimmick. Simple transitions will stay in CSS and Tailwind. We'll only consider an animation library like Motion for React during the UI/UX phase if shared-element or layout transitions genuinely need it—and never mix multiple animation libraries.
