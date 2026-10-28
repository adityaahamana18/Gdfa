# Gwalior District Football Association (GDFA)
### Official Website & Digital Management Portal

[![License](https://img.shields.io/badge/License-Proprietary-navy.svg)](#)
[![Python](https://img.shields.io/badge/Python-3.12-blue.svg)](#)
[![Django](https://img.shields.io/badge/Django-5.1-green.svg)](#)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](#)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg)](#)
[![Status](https://img.shields.io/badge/Status-Production--Ready-red.svg)](#)

---

## 1. Executive Summary

The **Gwalior District Football Association (GDFA)** official portal is a production-oriented sports governance platform built for the governing body of football in Gwalior District, Madhya Pradesh, India (established in 1952; affiliated with the **Madhya Pradesh Football Association (MPFA)** and the **All India Football Federation (AIFF)**).

Taking architectural and information design cues from national football federations (such as AIFF) while preserving district-level authenticity, this system combines:
1. **Official Public Website**: Dynamic hero slider, live announcement ticker, tournament match center, automated verified standings calculation, club and referee directories, youth scouting trials registration, and official circular repositories.
2. **Administrative Management Portal (`/admin-portal`)**: Role-based content management suite allowing association officials to record verified match scores, manage competitions, audit transactions, and process club affiliation applications without touching source code.

---

## 2. Technology Stack

| Layer | Technologies | Purpose |
|---|---|---|
| **Frontend** | React 18, Vite 6, Tailwind CSS, Lucide React, React Router 6 | Fast responsive federation UI, client routing, sports scorecards |
| **Backend** | Python 3.12, Django 5.1, Django REST Framework | Validated REST APIs, permissions enforcement, score transactions |
| **Database** | PostgreSQL 16 (with automated SQLite fallback for local development) | Normalized relational models for tournaments, standings, and audits |
| **Authentication** | Django Session & Token Authentication | Secure admin access with 5 fine-grained role levels |
| **Media & Static** | Persistent object storage / WhiteNoise 6.7 / Pillow 10.4 | Secure PDF circulars, image processing and asset delivery |
| **Deployment** | Docker, Docker Compose, Nginx, Gunicorn | Containerized production deployment ready for cloud hosting |

---

## 3. Role-Based Permissions Matrix (RBAC)

The custom admin portal enforces server-side role validation on every API endpoint:

| Role | Competitions & Matches | News & Homepage | Committee & Clubs | Enquiries | Users & Roles | Audit Logs |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Super Admin** | Full CRUD | Full CRUD | Full CRUD | Full CRUD | Full CRUD | Full Read |
| **Content Editor** | Read-Only | Full CRUD | Read-Only | Read-Only | No Access | Read-Only |
| **Competition Manager** | Full CRUD (Scores & Standings) | Read-Only | Read-Only | Read-Only | No Access | Read-Only |
| **Committee Manager** | Read-Only | Read-Only | Full CRUD (Archive/Restore) | Read-Only | No Access | Read-Only |
| **Viewer / Auditor** | Read-Only | Read-Only | Read-Only | Read-Only | No Access | Full Read |

---

## 4. Pre-Configured Demo Administrative Credentials

A comprehensive seed command (`python manage.py seed_demo_data`) populates realistic official records for Gwalior district football with the following pre-configured credentials:

| Role | Email | Password | Scope |
|---|---|---|---|
| **Super Admin** | `admin@gwaliorfootball.org` | `GdfaAdmin@2026` | Complete system governance |
| **Content Editor** | `editor@gwaliorfootball.org` | `EditorPass@2026` | Hero slider, news, documents, gallery |
| **Competition Manager** | `competitions@gwaliorfootball.org` | `CompManager@2026` | Leagues, fixtures, scores, standings |
| **Committee Manager** | `governance@gwaliorfootball.org` | `GovManager@2026` | Committee roster, club directory |
| **Viewer / Auditor** | `auditor@gwaliorfootball.org` | `AuditorPass@2026` | Read-only compliance and audit access |

---

## 5. Local Quick Start Guide

### Prerequisites
- Python 3.11+ or 3.12+
- Node.js 18+ and npm

### Step 1: Backend Setup
```bash
cd backend

# Create virtual environment (if not already created)
python -m venv venv

# Activate virtual environment
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
# Linux / macOS:
source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Seed verified demo data
python manage.py seed_demo_data

# Collect static files
python manage.py collectstatic --noinput

# Run development server
python manage.py runserver 8000
```
Backend API will be running at `http://127.0.0.1:8000/api/`.

### Step 2: Frontend Setup
In a separate terminal:
```bash
cd frontend

# Install dependencies
npm install

# Run Vite development server
npm run dev
```
Frontend portal will be live at `http://localhost:5173/`.

---

## 6. Standings & Score Finalization Architecture

To maintain regulatory integrity, official league tables adhere to strict criteria:
1. **Unverified Score Isolation**: Draft or unverified match scores are prevented from altering official standings.
2. **Atomic Recalculation**: When a match status is finalized (`FINALIZED`) with `is_result_verified = True`, an atomic database transaction executes:
   $$\text{Points} = (\text{Wins} \times 3) + (\text{Draws} \times 1)$$
   $$\text{Goal Difference} = \text{Goals For} - \text{Goals Against}$$
3. **Tie-Break Ordering**: Standings are sorted in strict hierarchy:
   1. Total Points (descending)
   2. Goal Difference (descending)
   3. Goals For (descending)
4. **Audit Trail**: Any score correction generates an immutable `AuditLog` entry documenting the actor, previous score, new score, and timestamp.

---

## 7. Database Backup & Restoration

### PostgreSQL Backup
```bash
# Export full database dump
pg_dump -U gdfa_user -h localhost -d gdfa_db -F c -b -v -f gdfa_backup_$(date +%Y%m%d).dump

# Restore from dump
pg_restore -U gdfa_user -h localhost -d gdfa_db -v -c gdfa_backup_20261029.dump
```

### SQLite Backup (Local Environment)
```bash
# Backup SQLite database
cp backend/db.sqlite3 backend/backups/db_backup_$(date +%Y%m%d).sqlite3

# Restore SQLite database
cp backend/backups/db_backup_20261029.sqlite3 backend/db.sqlite3
```

---

## 8. REST API Reference

| Endpoint | Method | Permissions | Description |
|---|---|---|---|
| `/api/auth/login/` | `POST` | Public | Authenticates admin user, returns session token & role |
| `/api/auth/me/` | `GET` | Authenticated | Current authenticated user profile and permissions |
| `/api/auth/logout/` | `POST` | Authenticated | Revokes authentication token |
| `/api/settings/` | `GET` / `PUT` | Public GET / Editor PUT | Site configuration, contact info, and messages |
| `/api/dashboard-stats/` | `GET` | Authenticated | Aggregated metrics for admin dashboard |
| `/api/news/` | `GET` / `POST` | Public GET / Editor POST | Official news articles and circular bulletins |
| `/api/news/{slug}/publish/` | `POST` | Content Editor | Instant article publication action |
| `/api/competitions/` | `GET` / `POST` | Public GET / Comp Manager | Tournaments, age categories, seasons |
| `/api/competitions/{slug}/full_overview/` | `GET` | Public | Comprehensive fixtures, standings & clubs hub |
| `/api/competitions/{slug}/recalculate_standings/` | `POST` | Comp Manager | Atomic standings recalculation trigger |
| `/api/matches/` | `GET` / `POST` | Public GET / Comp Manager | Fixtures and results |
| `/api/matches/{id}/record_score/` | `POST` | Comp Manager | Updates match scores and triggers standings update |
| `/api/clubs/` | `GET` / `POST` | Public GET / Comp Manager | Affiliated clubs & academies directory |
| `/api/officials/` | `GET` / `POST` | Public GET / Comp Manager | Accredited coaches & referees directory |
| `/api/committee-members/` | `GET` / `POST` | Public GET / Committee Mgr | Governance roster and executive members |
| `/api/documents/` | `GET` / `POST` | Public GET / Content Editor | Downloadable circulars, regulations, forms |
| `/api/enquiries/` | `GET` / `POST` | Public POST / Authenticated GET | Public registration submissions and trial applications |
| `/api/audit-logs/` | `GET` | Authenticated | Complete administrative audit history |
| `/api/users/` | `GET` / `POST` | Super Admin | Administrative staff and RBAC role delegation |

---

## 9. Automated Test Suite

A dedicated Django test suite verifies permission boundaries, draft content isolation, match score finalization, and spam honeypot rejection:

```bash
cd backend
python manage.py test
```

Test coverage includes:
- `test_auth_login_success_and_failure`
- `test_public_cannot_create_news_or_competitions`
- `test_role_based_permissions`
- `test_match_score_finalization_recalculates_standings`
- `test_draft_news_isolation_from_public`
- `test_enquiry_spam_protection`

---

## 10. Production Deployment with Docker Compose

To deploy the entire stack (PostgreSQL, Django Backend, Nginx, and React Frontend):

```bash
docker-compose up -d --build
```

The application will be accessible at:
- **Public Portal & Admin**: `http://localhost/`
- **Admin Direct Link**: `http://localhost/admin-portal/login`
- **Django API Root**: `http://localhost/api/`

---

*Gwalior District Football Association — Affiliated to Madhya Pradesh Football Association (MPFA) & All India Football Federation (AIFF).*

