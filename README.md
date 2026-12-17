# ALCÉRA

**GitHub repository:** https://github.com/dogadenizozdemir/ALCERA_web_project

**Luxury Within Reach.** A website for ALCÉRA, a café & restaurant with a romantic garden, built as the final project for Web Programming 2026.

Visitors can browse the menu, see student promotions and the gallery, book a table and send a message. The restaurant team uses a protected admin panel to approve reservations, read messages and manage the menu and promotions.

## Features

**Public site:** Home, About, Menu (filter by category), Student Promotions, Gallery, Reservation form, Contact (map + message form).

**Admin panel** (`/admin/login.html`): login/logout, dashboard overview, approve or reject reservations, read contact messages, add/edit/delete menu items, add/edit/delete promotions.

## Tech stack

| Part | Technology |
|---|---|
| Front end | HTML5, CSS3, vanilla JavaScript |
| Back end | Node.js, Express 5 (REST API) |
| Database | PostgreSQL 16 (runs in Docker) |
| Security | bcrypt password hashing, express-session, parameterized SQL, server-side validation |

## Project structure

```
ALCERA_web_project/
├── public/                 Front end (served by Express)
│   ├── css/, js/, images/
│   ├── index.html, about.html, menu.html, promotions.html,
│   │   gallery.html, reservation.html, contact.html
│   └── admin/              Admin panel pages
├── server/
│   ├── server.js           Express app (entry point)
│   ├── db.js               PostgreSQL connection pool
│   ├── routes/             API endpoints
│   ├── middleware/         requireAdmin, protectAdminPages
│   └── database/
│       ├── schema.sql      Tables
│       └── seed.sql        Sample data (menu, promotions, admin user)
├── docker-compose.yml      PostgreSQL database container
├── .env.example            Example settings
└── package.json
```

## How to run (with Docker, recommended)

**You need:** [Node.js](https://nodejs.org) 18 or newer, and [Docker Desktop](https://www.docker.com/products/docker-desktop/) (open and running).

1. Download the project and go into its folder:
   ```
   git clone https://github.com/dogadenizozdemir/ALCERA_web_project.git
   cd ALCERA_web_project
   ```
2. Install the packages and create your `.env` file from the example (Windows: `copy .env.example .env`):
   ```
   npm install
   cp .env.example .env
   ```
   Then open `.env` and write your own `DB_PASSWORD` and `SESSION_SECRET` (any password and any long random text).
3. Start the database (the first time, this also creates the tables and sample data):
   ```
   docker compose up -d
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open **http://localhost:3000** in your browser.

**Admin panel:** http://localhost:3000/admin/login.html
Username: `admin` Password: `alcera123`

The `.env` file keeps the passwords and the session secret. It is in `.gitignore`, so it is never uploaded to GitHub. `.env.example` only shows which settings are needed, without real values. The server and the database do not start without a `.env` file.

The database runs on port **5433** (not 5432), so it does not clash with another PostgreSQL on your computer.

**To stop:** `Ctrl + C` stops the server, `docker compose down` stops the database (data is kept).
**To reset the sample data:** `docker compose down -v` and then `docker compose up -d`.

## How to run without Docker

If you already have PostgreSQL installed:

1. Create the database and load the tables and sample data (use your own PostgreSQL user, for example `postgres`):
   ```
   psql -U postgres -c "CREATE DATABASE alcera"
   psql -U postgres -d alcera -f server/database/schema.sql
   psql -U postgres -d alcera -f server/database/seed.sql
   ```
   (You can also run the two `.sql` files in pgAdmin or DBeaver.)
2. Copy `.env.example` to `.env` and change the database settings to yours:
   ```
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=alcera
   ```
3. Run `npm install` and `npm start`, then open http://localhost:3000.

## API

All requests and responses are JSON. Errors look like `{ "error": "message" }`.

**Public**

| Method | URL | Description |
|---|---|---|
| GET | `/api/menu` (`?category=desserts`) | Menu items |
| GET | `/api/promotions` | Promotions |
| POST | `/api/reservations` | Book a table (status starts as `pending`) |
| POST | `/api/messages` | Send a contact message |

**Admin** (login required, otherwise `401`)

| Method | URL | Description |
|---|---|---|
| POST | `/api/admin/login`, `/api/admin/logout` | Log in / log out |
| GET | `/api/admin/me` | Who is logged in |
| GET | `/api/admin/reservations` | All reservations |
| PATCH | `/api/admin/reservations/:id` | Approve or reject (`{ "status": "approved" }`) |
| GET | `/api/admin/messages` | Contact messages, newest first |
| POST, PUT, DELETE | `/api/admin/menu`, `/api/admin/menu/:id` | Manage menu items |
| POST, PUT, DELETE | `/api/admin/promotions`, `/api/admin/promotions/:id` | Manage promotions |

## Security

- Admin passwords are stored as **bcrypt hashes**, never as plain text.
- Admin login uses **sessions** with an `httpOnly` cookie; admin API routes and admin pages are protected on the server.
- All SQL queries use **parameters** (`$1, $2`), which prevents SQL injection.
- All form data is **validated on the server** (and again by database `CHECK` rules).

## Team

- **Doğa** – design system, Home, About, Promotions, Gallery
- **Ceren** – Menu, Reservation, Contact, admin panel front end
- **Aleyna** – Node.js/Express API, PostgreSQL database, security