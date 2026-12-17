# 🎨 MEETIOR — Local Event Discovery & Meetup Platform

[![CI](https://github.com/nevil-sagpariya/Meetior/actions/workflows/ci.yml/badge.svg)](https://github.com/nevil-sagpariya/Meetior/actions/workflows/ci.yml)
![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0+-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-6.x-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

> **Semester 7 Academic Team Capstone Project**  
> Full-stack hyper-local event discovery, community demand aggregation, QR ticketing, and administrative governance web application built with Node.js, Express, Sequelize/MySQL, and a Vanilla JavaScript + HTML5 + CSS3 hand-drawn crayon UI.

---

## Table of Contents

- [Overview](#-overview)
- [Implemented Features](#-implemented-features)
- [UI Showcase](#-ui-showcase)
- [Architecture & Tech Stack](#-architecture--tech-stack)
- [Payment Architecture](#-payment-architecture)
- [Database Architecture](#-database-architecture)
- [Setup & Installation](#-setup--installation)
- [Testing & Continuous Integration](#-testing--continuous-integration)
- [Repository Structure](#-repository-structure)
- [Team & Contribution](#-team--contribution)

---

## 🌟 Overview

**Meetior** addresses the fragmentation of local community gatherings across Indian cities and smaller towns—where workshops, heritage walks, indie sessions, and tech meetups are often scattered across informal chat groups without structured discovery, seat tracking, or attendee demand signaling.

The platform connects three user roles in a single cohesive web application:
- **Attendees** discover city-level and near-me events, upvote or propose missing event ideas (**Demand Engine**), request repeat editions of past events (**Second Chance**), book seats, and receive signed digital QR passes.
- **Organizers** pin event venues on an interactive Leaflet map, manage capacity and pricing, track simulated/test settlements, and scan attendee QR passes with a mobile/webcam scanner (`jsQR`).
- **Administrators** govern users, events, reviews, reports, categories, platform commission settings, audit logs, and role-based permissions inside a dedicated multi-tab Admin Portal.

---

## ✨ Implemented Features

### Hyper-Local Discovery & Maps
- **Pan-India Location Resolution:** Seeded hierarchy of Indian **States/UTs (36)**, **Districts**, **Cities**, and **PIN Codes** (`PostalCodes`) with city aliasing (`utils/cityResolver.js`, e.g., Koba → Gandhinagar / Ahmedabad discovery scoping) and browser geolocation **Near Me** filtering.
- **Interactive Leaflet Maps:** Event detail venue maps (`detailLeafletMap`) and organizer pin-picker maps (`ceLeafletMap`) backed by OpenStreetMap tiles and Nominatim geocoding.
- **Day & Night Crayon Theme:** Responsive hand-drawn sketchbook interface with manual and time-based Day/Night mode toggle.

### Ticketing, Check-In & Notifications
- **Concurrency-Safe Reservations:** Seat capacity validation inside database transactions (`EventRegistrations`) preventing double-booking (`UNIQUE(user_id, event_id)`).
- **Cryptographic QR Passes:** Issues unique passes (`MTR-YYYYMMDD-XXXXXX`) signed via HMAC-SHA256 (`utils/ticketQr.js`) with SHA-256 token hashes persisted in `EventTickets`.
- **In-Browser QR Entry Scanner:** Organizers scan passes via live camera or uploaded QR image (`vendor/jsQR.js`) for atomic single-use entry recorded in `EventCheckIns` (`UNIQUE(ticket_id)`).
- **Scheduled Reminders & In-App Alerts:** Background `node-cron` worker (`jobs/reminderWorker.js`) creates `48h`, `24h`, and `2h` pre-event notifications deduplicated in `NotificationDeliveries`. *(Pass delivery and alerts operate inside the in-app notification center rather than an external SMS/WhatsApp gateway.)*

### Community Growth & Governance
- **Community Demand Engine:** Attendees propose needed events (`EventDemands`), upvote proposals (`DemandSupporters`), and organizers respond or link newly created events (`DemandResponses`).
- **Second Chance Requests:** Attendees request reruns of completed/cancelled events (`SecondChanceRequests`), and organizers update status or link new sessions (`SecondChanceResponses`).
- **Verified Post-Attendance Reviews:** Only attendees with a verified `EventCheckIns` record can submit ratings (`1–5`) and reviews (`EventReviews`).
- **Multi-Tab Admin Portal & RBAC:** Role-scoped access (`Super Admin`, `Event Moderator`, `Support Admin`, `Finance Admin` enforced via `adminPermissionMiddleware.js`), optional TOTP MFA setup/verification (`utils/mfa.js`), moderation actions (`EventModeration`, `Reports`), dynamic commission settings (`PlatformSettings`), and audit logging (`AdminAuditLogs`).
- **Authentication & Demo Hygiene:** Bcrypt password hashing, JWT authentication, `express-rate-limit` on auth/admin/payment routes, input validation (`express-validator`), and **Demo Mode: Contact Admin to reset password** notice on the login screen (no automated email reset mailer).

---

## 📸 UI Showcase

All screenshots below are captured directly from the running Meetior web application:

| Sunny Day Mode Discovery | Starry Night Mode UI |
| :---: | :---: |
| ![Meetior Day Mode Home](docs/screenshots/day-mode-home.png) | ![Meetior Night Mode Home](docs/screenshots/night-mode-home.png) |

| Interactive Leaflet Venue Map | Digital QR Event Pass |
| :---: | :---: |
| ![Leaflet Event Venue Map](docs/screenshots/leaflet-event-map.png) | ![QR Event Pass Modal](docs/screenshots/qr-event-pass.png) |

| Mobile Organizer QR Scanner | Super Admin Portal |
| :---: | :---: |
| ![Mobile QR Scanner](docs/screenshots/mobile-qr-scanner.png) | ![Super Admin Portal](docs/screenshots/admin-portal.png) |

---

## 🧱 Architecture & Tech Stack

| Layer | Technologies Actually Used | Notes |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3 ([`meetior.css`](frontend/src/styles/meetior.css)), Vanilla JavaScript ES6+ ([`app.js`](frontend/js/app.js), [`illustrations.js`](frontend/js/illustrations.js)) | Single-page application served directly by Express; no client framework runtime overhead |
| **Maps & Scanning** | Leaflet `1.9.4`, OpenStreetMap / Nominatim, `jsQR 1.4.0` | Bundled locally under `frontend/vendor/` with CDN fallbacks |
| **Asset Dev Tooling** | Vite `5.3.4` (`frontend/vite.config.js`) | Optional local dev proxy and static asset verification |
| **Backend API** | Node.js `18+`, Express `4.19.2`, Sequelize ORM `6.37.3`, `mysql2` | Modular routes, controllers, services, cron jobs, and RBAC middleware |
| **Security & Validation** | `jsonwebtoken`, `bcryptjs`, `express-validator`, `express-rate-limit`, `cors`, `multer` | Origin-restricted CORS (`FRONTEND_URL`), HMAC QR verification, TOTP MFA |
| **Database** | MySQL `8.0+` (InnoDB, `utf8mb4_unicode_ci`) | 27 Sequelize models ↔ 27 tables + 2 incremental migrations |

---

## 💳 Payment Architecture

**Razorpay Test Mode integration + Academic Demo Checkout Sandbox (Demo Wallet / UPI QR Generator).**

Meetior is configured strictly for academic demonstration and test-mode evaluation—**it does not process real live-money settlements**:

1. **Razorpay Test Mode (`POST /api/payments/create-order`, `POST /api/payments/verify`):**
   - `paymentController.js` explicitly checks for `rzp_test_...` test keys in `backend/.env` and verifies HMAC-SHA256 signatures via `crypto.timingSafeEqual`.
   - If keys are missing or left as placeholders, the server returns `503` rather than faking a paid gateway response. In non-production mode when Razorpay API calls fail, a `razorpay_sandbox_simulator` (`order_sim_...`) fallback preserves local testability.
2. **Academic Demo Wallet & PayPal Sandbox Top-Up (`POST /api/payments/demo-wallet-pay`):**
   - Guarded to development/demo mode (`NODE_ENV !== 'production'` or `DEMO_MODE=true`, unless `ENABLE_DEMO_PAYMENTS=false`).
   - Issues simulated `gateway: 'demo_wallet'` transactions (`order_wallet_...`, `pay_wallet_...`) and triggers pass issuance. The frontend wallet modal (`₹5,000` starting balance) and PayPal Sandbox top-up update `localStorage` state for demo testing.
3. **Authenticated UPI QR Generator (`GET /api/payments/upi-qr`):**
   - Requires JWT authentication and registration ownership (`reg.user_id === req.user.user_id`), computes the authoritative amount from `Event.price`, and returns a scannable `upi://pay?...` QR data URL (`qrcode`). Completion is confirmed locally in demo mode without a live NPCI/bank webhook.

---

## 🗄️ Database Architecture

- **Sequelize Models (27):** Defined in `backend/models/*.js` and registered with associations in [`backend/models/index.js`](backend/models/index.js).
- **MySQL Tables (27):** Provisioned 1-to-1 via `sequelize.sync()` or [`database/schema.sql`](database/schema.sql).
- **Migrations (2):** Incremental upgrade scripts in [`backend/migrations/`](backend/migrations/) (`001_admin_tables.js`, `002_super_admin_system.js`) for patching legacy databases without data loss.
- **Documentation & Diagrams:**
  - DDL Schema: [`database/schema.sql`](database/schema.sql)
  - Table Reference: [`database/database-schema.md`](database/database-schema.md)
  - Entity-Relationship Diagram: [`database/erd.mmd`](database/erd.mmd)
  - Foreign Key & Cascade Matrix (44 FKs): [`database/database-relationships.md`](database/database-relationships.md)

---

## 🚀 Setup & Installation

### 1. Prerequisites
- **Node.js** `v18.0.0` or higher (`npm` included)
- **MySQL Server** `8.0+` running on port `3306`

### 2. Configure Environment Variables
Inside `meetior/backend/`, copy `.env.example` to `.env` and set your own local database credentials and random `JWT_SECRET`:

```bash
cd meetior/backend
cp .env.example .env
```

Key variables in [`backend/.env.example`](backend/.env.example):
- `PORT`, `NODE_ENV`, `FRONTEND_URL` (comma-separated allowed origins in production; localhost allowed in development)
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `JWT_SECRET` (required, 16+ random characters), `JWT_EXPIRES_IN`
- `RAZORPAY_KEY_ID` (`rzp_test_...`), `RAZORPAY_KEY_SECRET` (optional; leave empty/placeholder for `503` guard & local demo mode)
- `GOOGLE_MAPS_API_KEY` (optional), `UPLOAD_MAX_SIZE_MB`, `UPLOAD_DIR`, `ADMIN_ENABLED`
- `DEMO_USER_PASSWORD`, `ADMIN_SEED_PASSWORD` (required in `backend/.env` when running `npm run seed` or `npm run reset:clean`)

### 3. Install Dependencies

```bash
# Backend dependencies
cd meetior/backend
npm install

# Frontend dev/check tooling (optional; Express serves frontend/ directly)
cd ../frontend
npm install
```

### 4. Initialize & Seed Database

From `meetior/backend/`:

```bash
# Verify .env configuration, MySQL connectivity, and schema status
npm run check

# Initialize tables and seed admin, baseline users, images, and sample Indian events
npm run reset:clean

# (Optional) Seed full Pan-India States/Districts/Cities/PIN codes
npm run seed:locations

# Pretty-print database summary in terminal
npm run db:view
```

Available maintenance scripts in [`backend/package.json`](backend/package.json):
- `npm run seed` — Run baseline user seeder, event image downloader, and public event gatherer
- `npm run clean:test` — Remove temporary bookings, tickets, and test payment records
- `npm run clean:demo` / `npm run clean:github` — Purge non-canonical test users and temporary records

### 5. Run the Application

```bash
cd meetior/backend
npm start
# or for auto-reload in development:
npm run dev
```

Open in your browser:
- **Web App:** `http://localhost:5000/`
- **Health Check:** `http://localhost:5000/api/health`
- **Admin Portal:** `http://localhost:5000/#admin`

---

## 🧪 Testing & Continuous Integration

| Check Type | Command / Trigger | What It Verifies |
| :--- | :--- | :--- |
| **GitHub Actions CI** ([`ci.yml`](.github/workflows/ci.yml)) | On push / PR to `main` | Runs `frontend` JS syntax validation (`npm run check`), Vite asset build (`npm run build`), and `backend` Node syntax checks (`node -c`) across `server.js`, configs, controllers, models, routes, middleware, services, and utils. **Does not run MySQL integration tests.** |
| **Local Integration Suite (150 Checks)** | `cd meetior/backend && npm test` | Executes [`tests/isolated.integration.js`](backend/tests/isolated.integration.js) against a temporary disposable local MySQL database (`meetior_test_*`, dropped on exit). Covers auth, RBAC, MFA, capacity concurrency, QR issuance/check-in, payment safeguards, location boundaries, and 5 legacy API/admin/sync suites, plus optional Playwright browser tab/map checks when Chromium/Edge + Playwright are available locally. |
| **Frontend Syntax & Assets** | `cd meetior/frontend && npm run check && npm run build` | Checks `js/app.js` and `js/illustrations.js` syntax and runs Vite static asset build. |

---

## 📁 Repository Structure

```text
meetior/
├── .github/workflows/ci.yml         # CI syntax & static asset verification pipeline
├── docs/
│   └── screenshots/                 # Real application UI screenshots (Day/Night, Map, QR, Admin)
├── backend/
│   ├── config/                      # App constants & Sequelize MySQL pool
│   ├── controllers/                 # Express route handlers (Auth, Events, Payments, Admin...)
│   ├── jobs/                        # node-cron reminder scheduler worker
│   ├── middleware/                  # JWT auth, role checks, admin RBAC permissions, rate limiters, multer
│   ├── migrations/                  # 2 incremental schema migration scripts
│   ├── models/                      # 27 Sequelize ORM models + index.js associations
│   ├── routes/                      # Modular Express API routers
│   ├── seeders/                     # Baseline Admin user seeder
│   ├── services/                    # In-app notification dispatch service
│   ├── tests/                       # Local Integration Suite (150 Checks) & browser check module
│   ├── utils/                       # Checkers, DB seeders, QR signer, TOTP MFA, city resolver
│   ├── .env.example                 # Template environment configuration (no real secrets)
│   ├── check_setup.js               # Environment & MySQL setup diagnostic CLI
│   ├── package.json
│   └── server.js                    # Express API & static frontend entry point (port 5000)
├── database/
│   ├── schema.sql                   # Authoritative 27-table MySQL DDL
│   ├── erd.mmd                      # Mermaid ERD (27 tables)
│   ├── database-schema.md           # Column-by-column reference documentation
│   ├── database-relationships.md    # Foreign keys & association specification (44 FKs)
│   └── README.md                    # Database commands & directory guide
├── frontend/
│   ├── index.html                   # HTML5 SPA markup & view containers
│   ├── js/                          # Vanilla JS SPA state, router, API client & SVG assets
│   ├── src/styles/meetior.css       # Hand-drawn crayon & Day/Night theme stylesheet
│   ├── vendor/                      # Local Leaflet 1.9.4 & jsQR 1.4.0 libraries
│   ├── package.json
│   └── vite.config.js               # Optional Vite local dev proxy & asset build configuration
└── README.md
```

---

## 👥 Team & Contribution

Meetior was developed collaboratively as a **Semester 7 Academic Team Capstone Project**. Repository authorship and specific module ownership should be finalized with exact team member details before external submission:

| Team Member | Role / Identifier | Contributions *(Confirm & Fill In)* |
| :--- | :--- | :--- |
| **Nevil Sagpariya** (`nevil-sagpariya`) | Repository Maintainer | *[Placeholder: Specify exact modules personally implemented — e.g., backend routes/models, UI modules, database design, or integration tests]* |
| *[Teammate 2 — Name Placeholder]* | *[Role Placeholder]* | *[Placeholder: Specify assigned backend/frontend/database contributions]* |
| *[Teammate 3 — Name Placeholder]* | *[Role Placeholder]* | *[Placeholder: Specify assigned backend/frontend/testing contributions]* |
| *[Teammate 4 — Name Placeholder — remove row if fewer members]* | *[Role Placeholder]* | *[Placeholder: Specify assigned contributions]* |
