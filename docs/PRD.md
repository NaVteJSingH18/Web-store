# Product Requirements

Working name: **Project Store** (temporary until we finalize branding in the UI/UX phase).

## What we're building

A central place to discover and learn from real software projects built by students and independent developers. Think of it like an App Store, except instead of downloading binaries, visitors browse projects, look through screenshots and architecture notes, read User and Developer Guides, and jump out to the live demo, GitHub repo, or docs.

The core idea is simple: **explore what others have built, understand how it works, learn from it, and build something of your own.**

## What we're intentionally leaving out

This is a learning and discovery catalog, not a social network. We are explicitly not building:
- Likes, dislikes, upvotes, or star ratings
- Comments, discussion feeds, followers, or direct messaging
- Public view counters, trending pages, or leaderboards
- Built-in code hosting, runnable app hosting, or raw video file hosting
- Fake projects, engagement stats, or placeholder testimonials

## Who uses it

- **Visitors (no login required):** Can browse, search, filter, read project pages and guides, follow external links, and report broken links or bad listings.
- **Contributors (logged in):** Can save private drafts, publish projects, upload screenshots/diagrams, manage their links, and edit their profile.
- **Admins:** Review reported issues, separate unverified reports from confirmed problems, moderate listings or accounts when needed, and maintain the standard tags/categories.

## Minimum requirements to publish

Saving a private draft has no strict rules so contributors don't lose work. To publish a project publicly, it needs:
1. Project name
2. Short description
3. Meaningful overview
4. At least a category and the technologies used
5. Contributor attribution
6. At least one useful artifact—either an external link (live demo, repo, docs, or video) or an uploaded visual (screenshot or architecture diagram)

User guides, developer guides, technical concepts, project types, difficulty levels, and learning outcomes are all encouraged, just not forced on every submission. Projects without public source code or a live deployment are still welcome as long as there is enough visual or written context for someone to learn from.

## Core design rules

- **Keep lifecycles separate:** Publication state (draft/published), maintenance state (active/completed/archived), link health (active/reported/confirmed broken), and moderation state (clear/reported/confirmed/removed) are tracked independently. A project shouldn't disappear just because its free-tier demo went offline.
- **Keep classifications distinct:** Development domain, application category, technologies, technical concepts, project type, and difficulty level are separate axes.
- **Discovery without popularity:** Search orders by relevance to the query. Browsing supports sorting by recency, alphabetical order, and difficulty—never by popularity or hidden scores.
- **Purposeful motion:** Transitions should clarify state changes and navigation (skeleton loading, inline feedback, smooth filter updates) using CSS/Tailwind first. Any heavier animation library is deferred until the UI/UX phase, and everything must respect `prefers-reduced-motion` and keyboard navigation.
