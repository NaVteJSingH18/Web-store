# Development Roadmap

Building one milestone at a time, testing each piece before moving on.

## Done

### Milestone 1 — Project Foundation
- Set up repo layout (`client/`, `server/`, `docs/`) and `.gitignore`
- Built Express base app with env config, Atlas connection helper, `/api/health`, 404 handling, and centralized error responses
- Set up React + Vite + React Router + Tailwind CSS tokens and Vite `/api` proxy
- Verified all 7 checks locally, including live MongoDB Atlas connection and Git ignoring `server/.env`

## In Progress

### Milestone 2 — Authentication & Contributor Profiles
- **Done:** Refined `User` model (`server/src/models/User.js`) and built + tested `POST /api/auth/register` (`bcrypt` cost 12, `express-validator`, allowlisted fields, duplicate handling)
- **Next:** Login, logout, `/api/auth/me`, `HttpOnly` JWT cookie + `authenticate`/role middleware, rate limiting, contributor profile endpoints, and frontend auth pages

## Upcoming

- **Milestone 3 — Standardized Taxonomy & Project Authoring Core:** Classification models, seed data, `Project` schema, drafts, publishing validation, and ownership checks
- **Milestone 4 — Media Uploads & External Resources:** `Multer` + `Cloudinary` screenshots/icons/diagrams and typed external resource links
- **Milestone 5 — Public Catalogue, Search & Filtering:** Weighted MongoDB `$text` search, multi-facet filters, sorting, and pagination
- **Milestone 6 — Project Detail & Related Projects:** Showcase page, sanitized Markdown guides, and deterministic related-project matching
- **Milestone 7 — Reporting, Moderation & Admin Console:** Broken-link/content reporting (`reported` vs `confirmed`) and admin tools
- **Milestone 8 — Seeding, Security Hardening, Deployment & Interview Prep:** Real project seed data, query profiling, deployment, and architecture review
