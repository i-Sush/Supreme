# Supreme Batteries – Complete Full-Stack Web Application

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma_ORM-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)

A complete, production-ready, full-stack software application engineered for **Supreme Batteries**, an automotive battery sales and vehicle electrical repair business located in **Kagal, District Kolhapur, Maharashtra, India**.

This application is built with a decoupled architecture featuring a React + Vite + TypeScript frontend, an Express.js + TypeScript REST API backend, and a PostgreSQL database orchestrated by Prisma ORM.

---

## 🏢 Business Overview

- **Business Name**: Supreme Batteries
- **Location**: Kagal, District Kolhapur, Maharashtra, India
- **Heritage**: Over a decade operating in Kagal; the owner's father has been mastering automotive electrical systems and battery engineering since the age of 17.
- **Authorized Brands**: Amaron, Powerzone, Skytech
- **Workshop Offerings (9 Core Services)**:
  1. Two-wheeler repair work
  2. Selected four-wheeler repair work
  3. Car battery sales
  4. Bike battery sales
  5. Armature work
  6. Inverter-related work
  7. Battery charging
  8. Tractor-related battery work
  9. Transport vehicle-related battery work
- **Strict Compliance**: No fabricated phone numbers, addresses, or fake reviews. Business details are 100% configurable via the Admin Panel, and WhatsApp connectivity remains safely disabled until a verified business number is set.

---

## 🎨 Design System: "Premium Automotive Hybrid"

- **Primary Background**: Deep Charcoal (`#111315`), Dark Black (`#090B0D`)
- **Accent**: Electric Blue (`#168BFF`), Hover Glow (`#0072E5`)
- **Typography Colors**: Pure White (`#FFFFFF`), Metallic Silver (`#BFC5CC`), Secondary Grey (`#9299A2`)
- **Typography Pairing**: `Rajdhani` (High-torque automotive headers) & `Inter` (Neutral body typography)
- **Branding**: Bespoke SVG emblem combining a heavy-duty battery silhouette, terminal terminals (+/-), chassis armor, and an electric spark bolt.

---

## 🚀 Key Features

### Public-Facing Application
- **Home (`/`)**: High-impact automotive hero section ("Powering Every Journey"), business heritage summary, dynamic featured services, authorized brand cards, "Why Choose Supreme Batteries", battery highlights, enquiry CTA, and interactive Google Map of Kagal, Kolhapur.
- **About (`/about`)**: Narrative covering the workshop's decade-long community trust, the founder's father starting at age 17, core values, and workshop diagnostic capabilities.
- **Services (`/services`)**: Dynamic service showcase powered by PostgreSQL, categorized filtering, and one-click enquiry pre-fill.
- **Battery Catalogue (`/batteries`)**: Search by name or model, brand filters (Amaron, Powerzone, Skytech), vehicle category filters (Two-Wheeler, Car, Tractor, Commercial, Inverter), and stock availability chips.
- **Product Details (`/batteries/:slug`)**: High-resolution image card, comprehensive electrical specifications table, vehicle compatibility tags, warranty duration, and direct quote buttons.
- **Gallery (`/gallery`)**: Category-filtered workshop images with lightbox zoom.
- **Contact (`/contact`)**: Validated contact form (Zod + React Hook Form) storing submissions in PostgreSQL, WhatsApp Business button, Google Maps search link for Kagal, and business hours.

### Admin Control Center
- **Secure Authentication (`/admin/login`)**: Bcrypt password hashing, JWT session management, role-based authorization, and protected route wrappers. Public registration is disabled.
- **Dashboard (`/admin/dashboard`)**: Real-time database metrics (total products, services, enquiries, pending actions), recent customer enquiries table with instant status actions, and recently added batteries.
- **Product Management (`/admin/products`)**: Add, edit, delete, upload images, manage technical specifications (key-value editor), vehicle compatibility tags, prices, and stock/publish toggles.
- **Brand Management (`/admin/brands`)**: Full CRUD for Amaron, Powerzone, Skytech, and custom brands.
- **Category Management (`/admin/categories`)**: Manage Two-Wheeler, Four-Wheeler, Tractor, Inverter, and Commercial categories.
- **Service Management (`/admin/services`)**: Full CRUD for all 9 official services.
- **Enquiry Management (`/admin/enquiries`)**: Review customer submissions, change status (`PENDING`, `CONTACTED`, `COMPLETED`, `REJECTED`), record internal admin notes, and delete records.
- **Gallery Management (`/admin/gallery`)**: Upload physical workshop images (JPG, PNG, WebP) with titles and categories.
- **Testimonials (`/admin/testimonials`)**: Manage genuine customer feedback (no fabricated reviews).
- **Business Settings (`/admin/settings`)**: Update workshop address, phone, WhatsApp Business number, WhatsApp enabled switch, opening hours, and hero text.
- **User Management (`/admin/users`)**: Create and manage staff admin accounts with role separation (`ADMIN` vs. `SUPERADMIN`).

---

## 📂 Project Structure

```
c:\BT\SUPREME\
├── frontend/                     # React + TypeScript + Vite Client
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/            # ProtectedRoute and admin widgets
│   │   │   ├── common/           # Custom Supreme Batteries Logo
│   │   │   └── layout/           # Navbar, Footer, PublicLayout, AdminLayout
│   │   ├── context/              # AuthContext & SettingsContext
│   │   ├── pages/
│   │   │   ├── admin/            # 10 Admin management modules & Login
│   │   │   └── public/           # 7 Public customer-facing pages
│   │   ├── services/             # Axios API client & interceptors
│   │   ├── types/                # Strict TypeScript schemas
│   │   ├── App.tsx               # Full router definition
│   │   ├── main.tsx              # DOM mounting point
│   │   └── index.css             # Tailwind base & automotive styling
│   ├── public/                   # SVG logo, robots.txt, sitemap.xml
│   ├── index.html                # Structured data & SEO meta tags
│   ├── tailwind.config.js        # Brand color palette (#111315, #168BFF...)
│   ├── vite.config.ts            # Vite proxy configuration
│   └── package.json
│
├── backend/                      # Node.js + Express.js + Prisma REST API
│   ├── src/
│   │   ├── config/               # Prisma singleton & environment validator
│   │   ├── controllers/          # 12 REST API business logic controllers
│   │   ├── middleware/           # JWT Auth, Role Guard, Rate Limiter, Multer
│   │   ├── routes/               # Public, Auth, and Protected Admin routes
│   │   ├── utils/                # Slugify and helper routines
│   │   ├── validators/           # Zod schema request validators
│   │   ├── app.ts                # Express application setup
│   │   └── server.ts             # Server entrypoint & graceful shutdown
│   ├── prisma/
│   │   ├── schema.prisma         # 10 Database models & 2 Enums
│   │   ├── seed.ts               # SuperAdmin, Brands, Categories, Services seed
│   │   └── migrations/           # Version-controlled SQL migrations
│   ├── uploads/                  # Dedicated physical image storage
│   ├── tsconfig.json             # Backend TypeScript configuration
│   ├── .env                      # Local PostgreSQL credentials
│   └── package.json
│
├── docs/                         # Architecture, Database, and API guides
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   └── API.md
│
├── README.md                     # Monorepo documentation
├── START.md                      # Local startup guide
├── DATABASE.md                   # Database specification
├── API.md                        # REST API endpoint reference
├── DEPLOYMENT.md                 # Production deployment (Ubuntu/Nginx/PM2)
├── package.json                  # Root runner scripts (concurrently)
└── .gitignore
```

---

## 🛠️ Technology Stack

| Layer | Technology | Details |
|---|---|---|
| **Frontend** | React 18 & TypeScript | Component architecture with strict type safety |
| **Build Tool** | Vite 6 | Instant HMR and optimized production bundles |
| **Styling** | Tailwind CSS 3.4 | Premium Automotive theme with electric blue accents |
| **Icons & Motion** | Lucide React & Framer Motion | High-performance vector icons and subtle transitions |
| **Routing** | React Router DOM v6 | SPA navigation, nested layouts, protected admin routes |
| **Forms & Validation**| React Hook Form & Zod | Defensive client-side and server-side schema verification |
| **Backend Runtime** | Node.js (v20+ / v24) | High-throughput asynchronous event loop |
| **Web Framework** | Express.js 4 | Clean modular REST API architecture |
| **Language** | TypeScript 5.7 | End-to-end type safety |
| **Database** | PostgreSQL 18 | ACID-compliant relational persistence |
| **ORM** | Prisma ORM 5.22 | Declarative migrations, typed client, and seed engine |
| **Authentication** | JWT & Bcrypt | Salted password hashing, bearer tokens, role enforcement |
| **File Storage** | Multer | Local disk storage with MIME validation & deletion hooks |
| **Security** | Helmet & Rate Limit | Secure headers, XSS prevention, and brute-force mitigation |

---

## ⚡ Quick Start (Local Development)

### 1. Database Setup
Create database in PostgreSQL:
```sql
CREATE DATABASE supreme_batteries;
```

### 2. Configure Environment
Backend `.env` is already configured for local PostgreSQL on port 5432:
```env
DATABASE_URL="postgresql://postgres:Admin@123@localhost:5432/supreme_batteries?schema=public"
PORT=5000
```

### 3. Migrate & Seed Database
```bash
npm run db:migrate
npm run db:seed
```

### 4. Run Application
```bash
npm run dev
```
- **Public Website**: [http://localhost:5173](http://localhost:5173)
- **Admin Login**: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
  - **Email**: `admin@supremebatteries.com`
  - **Password**: `Admin@Supreme2026!`
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)

For full step-by-step instructions, see [START.md](file:///c:/BT/SUPREME/START.md).
For production deployment on Linux, see [DEPLOYMENT.md](file:///c:/BT/SUPREME/DEPLOYMENT.md).
#   S u p r e m e  
 