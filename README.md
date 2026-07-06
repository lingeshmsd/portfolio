# Personal Portfolio Website

A full-stack portfolio: plain HTML/CSS/JS frontend, Node.js/Express backend,
PostgreSQL database. Projects and skills are stored as real database records
and rendered dynamically — edit the database, not the HTML, to update the
site.

Design concept: the site is framed as a library card catalog — a fitting
metaphor for a portfolio that's literally backed by a database of records.
Projects appear as catalog cards with tabs and status stamps; skills appear
as a ledger; the contact form is a "request slip."

## Stack

- **Frontend:** plain HTML, CSS, JavaScript (no framework, no build step)
- **Backend:** Node.js + Express
- **Database:** PostgreSQL

## Project structure

```
portfolio-website/
├── backend/
│   ├── server.js              Express app entry point
│   ├── db/
│   │   ├── schema.sql         Table definitions
│   │   ├── seed.sql           Sample data — replace with your own
│   │   └── pool.js            PostgreSQL connection pool
│   ├── controllers/           Request handlers per resource
│   ├── routes/                Express route definitions
│   ├── middleware/apiKey.js   Guards write operations
│   └── .env.example           Copy to .env and fill in
└── frontend/
    ├── index.html
    ├── css/style.css
    └── js/                    main.js, projects.js, skills.js, contact.js
```

## Setup

### 1. Install PostgreSQL and create a database

```bash
createdb portfolio
```

### 2. Load the schema and sample data

```bash
cd backend
psql -U <your_pg_user> -d portfolio -f db/schema.sql
psql -U <your_pg_user> -d portfolio -f db/seed.sql
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials and set `ADMIN_API_KEY` to a
long random string (e.g. `openssl rand -hex 32`). This key is required on
the `x-api-key` header for any request that creates, edits, or deletes a
project — visitors browsing the site never need it.

### 4. Install dependencies and run

```bash
npm install
npm start
```

Visit **http://localhost:3000** — the same Express server serves both the
API (under `/api`) and the static frontend, so there's nothing else to run.

## Editing your content

The frontend never hard-codes your projects or skills — it fetches them
from the API at load time. To update your site, update the database:

```bash
# Add a project (requires the API key)
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -H "x-api-key: <your ADMIN_API_KEY>" \
  -d '{
    "catalog_no": "005",
    "title": "Your Project",
    "subtitle": "One line describing it",
    "description": "A longer paragraph about what it does and how you built it.",
    "tech_stack": ["React", "Node.js"],
    "status": "completed",
    "year_completed": 2026,
    "github_url": "https://github.com/you/your-project",
    "featured": true,
    "sort_order": 0
  }'
```

Or edit rows directly with `psql` / any Postgres GUI (TablePlus, pgAdmin,
DBeaver). `PUT /api/projects/:id` accepts partial updates — send only the
fields you want to change.

## API reference

| Method | Route              | Auth required | Purpose                          |
|--------|--------------------|:--------------:|-----------------------------------|
| GET    | `/api/projects`     | No             | List all projects                 |
| GET    | `/api/projects/:id` | No             | Get one project                   |
| POST   | `/api/projects`     | Yes            | Create a project                  |
| PUT    | `/api/projects/:id` | Yes            | Update a project (partial OK)     |
| DELETE | `/api/projects/:id` | Yes            | Delete a project                  |
| GET    | `/api/skills`       | No             | List skills, grouped by category  |
| POST   | `/api/contact`      | No             | Submit the contact form           |
| GET    | `/api/contact`      | Yes            | Read submitted messages           |
| GET    | `/api/health`        | No             | Health check                      |

"Auth required" means the request must include header
`x-api-key: <your ADMIN_API_KEY>`.

## Personalizing the design

Colors, fonts, and spacing are all defined as CSS variables at the top of
`frontend/css/style.css` — change the palette there without touching layout
rules. Copy in `index.html` (name, intro, section headings) is plain text,
easy to rewrite to match your own voice.

## Deploying

- **Database:** any managed Postgres works (Railway, Supabase, Neon, RDS).
- **Backend + frontend:** since Express serves both from one process, any
  Node host works (Render, Railway, Fly.io, a VPS). Set the same environment
  variables from `.env.example` in your host's dashboard.
