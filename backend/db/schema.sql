-- Portfolio database schema
-- Run with: psql -U <user> -d <database> -f schema.sql

DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS skills;

-- Each row is one "record" in the catalog: a project to showcase.
CREATE TABLE projects (
    id            SERIAL PRIMARY KEY,
    catalog_no    VARCHAR(10) UNIQUE NOT NULL,      -- e.g. '001', shown on the card like a call number
    title         VARCHAR(120) NOT NULL,
    subtitle      VARCHAR(200),                     -- one-line description of what it does
    description   TEXT NOT NULL,                    -- longer summary shown on the card back / expanded view
    tech_stack    TEXT[] NOT NULL DEFAULT '{}',      -- e.g. {'Next.js','Prisma','Stripe'}
    role          VARCHAR(120),                      -- e.g. 'Solo full-stack developer'
    status        VARCHAR(20) NOT NULL DEFAULT 'completed' CHECK (status IN ('completed','in-progress')),
    year_completed SMALLINT,
    github_url    VARCHAR(300),
    live_url      VARCHAR(300),
    image_url     VARCHAR(300),
    featured      BOOLEAN NOT NULL DEFAULT false,
    sort_order    INTEGER NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Skills grouped by category, e.g. 'Languages', 'Frameworks', 'Databases', 'Tools'
CREATE TABLE skills (
    id            SERIAL PRIMARY KEY,
    category      VARCHAR(80) NOT NULL,
    name          VARCHAR(80) NOT NULL,
    level         SMALLINT NOT NULL DEFAULT 3 CHECK (level BETWEEN 1 AND 5),
    sort_order    INTEGER NOT NULL DEFAULT 0
);

-- Messages submitted through the contact form
CREATE TABLE messages (
    id            SERIAL PRIMARY KEY,
    name          VARCHAR(120) NOT NULL,
    email         VARCHAR(200) NOT NULL,
    message       TEXT NOT NULL,
    read          BOOLEAN NOT NULL DEFAULT false,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_projects_sort ON projects (featured DESC, sort_order ASC);
CREATE INDEX idx_skills_category ON skills (category, sort_order);
CREATE INDEX idx_messages_created ON messages (created_at DESC);
