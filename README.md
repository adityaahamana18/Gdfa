# Gwalior District Football Association (GDFA)
### Official Digital Governance Platform & Match Management System

[![License](https://img.shields.io/badge/License-Proprietary-navy.svg)](#)
[![Python](https://img.shields.io/badge/Python-3.12-blue.svg)](https://www.python.org/)
[![Django](https://img.shields.io/badge/Django-5.1-0C4B33.svg)](https://www.djangoproject.com/)
[![React](https://img.shields.io/badge/React-19.0-61dafb.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38bdf8.svg)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/Database-Neon_PostgreSQL-336791.svg)](https://neon.tech/)
[![Deployment](https://img.shields.io/badge/Cloud-Vercel_%7C_Render-black.svg)](#)
[![Status](https://img.shields.io/badge/Status-Production--Ready-emerald.svg)](#)

---

## 1. Executive Summary

The **Gwalior District Football Association (GDFA)** official portal is an enterprise-grade digital sports governance ecosystem engineered for the apex district governing body of football in Gwalior District, Madhya Pradesh, India (established in 1952; affiliated with the **Madhya Pradesh Football Association (MPFA)** and the **All India Football Federation (AIFF)**).

Taking architectural standards from premier football federations while maintaining deep district-level grassroots authenticity, this platform integrates:

1. **Official Public Web Portal**: Dynamic hero spotlight, verified leadership directives, tournament match center, automated atomic league standings calculation, affiliated club registry, accredited referee/coach directories, grassroots trials registration, downloadable statutory documents, and tournament photo gallery.
2. **Administrative Management Suite (`/admin-portal`)**: Role-based content and sports management console enabling authorized association officers to record verified match scores, manage executive committee rosters, upload member profile photos, publish press circulars, inspect audit logs, and process club affiliations without touching source code.
3. **Cloud-Native Architecture**: High-availability cloud configuration powered by **Neon Serverless PostgreSQL**, **Render Web Backend**, and **Vercel Edge CDN Frontend**.

---

## 2. Lead Architect & Developer

This platform was designed, engineered, and deployed by:

- **Lead Full Stack Developer & Architect**: **Aditya Ahamana**
- **GitHub**: [@adityaahamana18](https://github.com/adityaahamana18)
- **LinkedIn**: [linkedin.com/in/adityaahamana](https://www.linkedin.com/in/adityaahamana)
- **Email**: [adityaahamana18@gmail.com](mailto:adityaahamana18@gmail.com)

---

## 3. Technology Stack & Cloud Infrastructure

| Layer | Technologies | Deployment Target | Purpose |
|---|---|---|---|
| **Frontend SPA** | React 19, Vite, Tailwind CSS, Lucide React, Framer Motion | **Vercel Edge Network** | Sub-second global page loads, animated match centres, interactive admin CMS |
| **Backend REST API** | Python 3.12, Django 5.1, Django REST Framework | **Render Web Service** | Secure REST endpoints, role permissions, multipart file uploads, atomic score finalization |
| **Primary Database** | PostgreSQL 16 (Serverless with Connection Pooling) | **Neon Cloud (AWS ap-southeast-1)** | Normalized relational schema, automated transaction rollback, persistent cloud storage |
| **Asset Delivery** | WhiteNoise 6.7, Native Public Static Distribution | Vercel CDN & WhiteNoise | Bundled portraits, tournament circular PDFs, branding assets |
| **Containerization** | Docker, Docker Compose, Gunicorn | Optional Self-Hosted / VPS | Portable multi-container production build ready for dedicated servers |

---

## 4. Key Platform Features

### 🏛️ Executive Governance & Leadership
- **Office of the President**: Dedicated spotlight featuring **Mr. Jyoditya Bhadoriya** (President • GDFA) on the homepage executive directive and governance roster.
- **Top-Level Navigation**: Direct top-level access to the **Executive Committee** (`/governance`) showcasing elected officers, Vice Presidents, General Secretary, Treasurer, and District Council members.
- **Full Portrait Photo Presentation**: Photos display completely uncropped (`object-contain`) within 3:4 portrait aspect frames with ambient backdrops.

### ⚽ Tournament Match Centre & Automated Standings Engine
- Strict regulatory score finalization: Draft or unverified matches cannot alter official standings.
- Atomic recalculation upon finalization (`FINALIZED` with `is_result_verified = True`):
  $$\text{Points} = (\text{Wins} \times 3) + (\text{Draws} \times 1)$$
  $$\text{Goal Difference} = \text{Goals For} - \text{Goals Against}$$
- Tie-break hierarchy: Points $\rightarrow$ Goal Difference $\rightarrow$ Goals Scored.
- Complete audit logging on score modifications documenting actor identity, timestamps, and previous values.

### 🛡️ Administrative CMS & Photo Upload System
- **File Upload Engine**: Committee manager supports direct file uploads (`.jpg`, `.jpeg`, `.png`, `.webp`) with instant live preview.
- **Static & URL Paths**: Supports relative CDN paths (`/images/...`) as well as external media URLs.
- **Archive without Deletion**: Committee members and clubs can be archived/restored to preserve historical accuracy without deleting database records.

---

## 5. Role-Based Access Control (RBAC) Matrix

The custom administrative portal enforces server-side role validation on every API endpoint:

| Role | Competitions & Matches | News & Homepage | Committee & Clubs | Enquiries | Users & Roles | Audit Logs |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Super Admin** | Full CRUD | Full CRUD | Full CRUD | Full CRUD | Full CRUD | Full Read |
| **Content Editor** | Read-Only | Full CRUD | Read-Only | Read-Only | No Access | Read-Only |
| **Competition Manager** | Full CRUD (Scores & Standings) | Read-Only | Read-Only | Read-Only | No Access | Read-Only |
| **Committee Manager** | Read-Only | Read-Only | Full CRUD (Photos/Roster) | Read-Only | No Access | Read-Only |
| **Viewer / Auditor** | Read-Only | Read-Only | Read-Only | Read-Only | No Access | Full Read |

---

## 6. Pre-Configured Demo Administrative Credentials

Seeded via `python manage.py seed_demo_data` with verified GDFA credentials:

| Role | Email / Username | Password | Operational Scope |
|---|---|---|---|
| **Super Admin** | `admin@gwaliorfootball.org` | `GdfaAdmin@2026` | Complete system configuration & user management |
| **Content Editor** | `editor@gwaliorfootball.org` | `EditorPass@2026` | Hero slider, news, documents, photo gallery |
| **Competition Manager** | `competitions@gwaliorfootball.org` | `CompManager@2026` | Leagues, fixtures, verified score recording |
| **Committee Manager** | `governance@gwaliorfootball.org` | `GovManager@2026` | Executive committee roster & member photos |
| **Viewer / Auditor** | `auditor@gwaliorfootball.org` | `AuditorPass@2026` | Read-only compliance inspection & audit history |

---

## 7. Project Directory Structure

```
gdfa/
├── backend/                       # Django 5 REST Backend
│   ├── config/                    # Core project settings and WSGI/ASGI configuration
│   │   ├── settings.py            # Environment-aware settings (Neon DB, CORS, Static)
│   │   ├── urls.py                # Root routing and API endpoints
│   │   └── wsgi.py                # WSGI entry point for Gunicorn
│   ├── core/                      # Custom User model, SiteSettings, and AuditLog
│   │   ├── management/commands/   # seed_demo_data.py automation
│   │   └── models.py
│   ├── football/                  # Competitions, Matches, Clubs, Venues & Standings
│   ├── governance/                # CommitteeCategory & CommitteeMember models & API
│   ├── content/                   # News, Articles, Documents, and Hero Slides
│   ├── enquiries/                 # Club Affiliations, Trials registrations & Contact
│   ├── media/                     # Committee and tournament upload directory
│   ├── staticfiles/               # Collected static files for WhiteNoise
│   ├── requirements.txt           # Python dependencies
│   └── gd_data.json               # Seed fixtures
├── frontend/                      # React 19 + Vite Frontend SPA
│   ├── public/                    # Static assets & images
│   │   ├── images/                # Leadership photos (President, Developer, Crest)
│   │   ├── logo.png               # Official GDFA crest
│   │   └── _redirects             # SPA routing rules for static hosts
│   ├── src/
│   │   ├── admin/                 # Management Portal modules (Matches, Committee, CMS)
│   │   ├── api/                   # Fetch client with token authentication & multipart
│   │   ├── components/            # Layout, Navigation, Footer, Modals, Motion wrappers
│   │   ├── pages/                 # Public routes (Home, Governance, Matches, Clubs, etc.)
│   │   ├── App.jsx                # Router definition
│   │   └── main.jsx               # Application root
│   ├── package.json               # Frontend dependencies & build scripts
│   └── vite.config.js             # Vite configuration with proxy rules
├── docker-compose.yml             # Full-stack container orchestration
├── Dockerfile                     # Multi-stage production container
└── README.md                      # Project documentation
```

---

## 8. Local Development Setup Guide

### Prerequisites
- **Python**: 3.11+ or 3.12+
- **Node.js**: 18+ or 20+
- **Git**

### 1. Clone Repository
```bash
git clone https://github.com/adityaahamana18/Gdfa.git
cd Gdfa
```

### 2. Backend Configuration
```bash
cd backend

# Create and activate virtual environment
python -m venv venv

# Windows PowerShell:
.\venv\Scripts\Activate.ps1
# Linux / macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables (.env in backend directory)
# Example:
# SECRET_KEY=your-development-secret-key
# DEBUG=True
# DATABASE_URL=postgresql://user:password@ep-host.neon.tech/neondb?sslmode=require
# ALLOWED_HOSTS=localhost,127.0.0.1,.onrender.com
# CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

# Apply database migrations
python manage.py migrate

# Seed official GDFA demo data
python manage.py seed_demo_data

# Run backend development server
python manage.py runserver 127.0.0.1:8001
```
*API will be live at `http://127.0.0.1:8001/api/`.*

### 3. Frontend Configuration
In a second terminal window:
```bash
cd frontend

# Install npm packages
npm install

# Run Vite dev server
npm run dev -- --host 127.0.0.1 --port 5173
```
*Frontend will be live at `http://127.0.0.1:5173/`.*

---

## 9. Production Deployment

### Option A: Cloud Architecture (Current Live Setup)

#### 1. Backend on Render
- **Build Command**: `pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate`
- **Start Command**: `gunicorn config.wsgi:application --bind 0.0.0.0:$PORT`
- **Environment Variables**:
  - `DATABASE_URL`: Neon PostgreSQL connection string (`sslmode=require`)
  - `SECRET_KEY`: Production secret key
  - `DEBUG`: `False`
  - `ALLOWED_HOSTS`: `.onrender.com,localhost`
  - `CORS_ALLOWED_ORIGINS`: `https://your-vercel-app.vercel.app`

#### 2. Frontend on Vercel
- **Framework Preset**: Vite
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_BASE_URL`: `https://gdfa-backend-v8o2.onrender.com/api`

### Option B: Docker Compose (Self-Hosted / VPS)
```bash
docker-compose up -d --build
```
Access the application at `http://localhost/` and the admin portal at `http://localhost/admin-portal/login`.

---

## 10. Automated Test Suite

Run Django's test runner to verify API security, role boundaries, and calculation integrity:

```bash
cd backend
python manage.py test
```

Test coverage includes:
- Role-based authorization and session token verification
- Unverified draft score isolation from public standings
- Atomic league standings table recalculation
- Honeypot and rate-limiting validation on contact and trial forms

---

## 11. Official Affiliation & Governance Notice

The **Gwalior District Football Association (GDFA)** operates in full accordance with the statutory mandates of the **Madhya Pradesh Football Association (MPFA)** and the **All India Football Federation (AIFF)**. 

- **State Body**: Madhya Pradesh Football Association (MPFA)
- **National Body**: All India Football Federation (AIFF)
- **Registered Office**: Gwalior, Madhya Pradesh, India
- **Official Stadium**: Captain Roop Singh Stadium Football Arena, Gwalior

---

*© 2026 Gwalior District Football Association (GDFA). All rights reserved.*  
*Engineered & Developed by **Aditya Ahamana**.*
