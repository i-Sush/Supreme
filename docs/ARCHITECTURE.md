# Supreme Batteries – System Architecture

## 1. Overview
Supreme Batteries is a production-grade full-stack web application designed for a real automotive battery sales and vehicle electrical repair business based in **Kagal, District Kolhapur, Maharashtra, India**.

The application operates as a decoupled client-server architecture:
- **Frontend Layer**: Modern Single Page Application (SPA) built with React 18, TypeScript, Tailwind CSS, React Router DOM, and Framer Motion.
- **Backend API Layer**: RESTful Express.js application written in TypeScript, enforcing secure session validation, role-based authorization, rate limiting, and defensive input parsing.
- **Database Layer**: PostgreSQL 18 managed through Prisma ORM, utilizing ACID-compliant relational schemas, indexed lookups, and migration history.
- **File Storage**: Dedicated localized static uploads folder with MIME validation, randomized filename hashing, and cleanup hooks on entity deletion.

---

## 2. Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                                  CLIENT LAYER                                     |
|                                                                                   |
|  +-------------------------------------+   +-----------------------------------+  |
|  |           Public Website            |   |           Admin Portal            |  |
|  | - Home, About, Services             |   | - Dashboard KPI Metrics           |  |
|  | - Battery Catalogue & Filters       |   | - Product / Brand / Category CRUD |  |
|  | - Product Details & Specs           |   | - Service & Gallery Management    |  |
|  | - Customer Enquiry & WhatsApp CTA   |   | - Enquiry Response & Admin Notes  |  |
|  | - Workshop Location & Google Maps   |   | - Business Settings Management    |  |
|  +-------------------------------------+   +-----------------------------------+  |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼ HTTPS / JSON REST
+-----------------------------------------------------------------------------------+
|                              BACKEND API (EXPRESS.JS)                             |
|                                                                                   |
|  +-----------------------------------------------------------------------------+  |
|  | Security & Ingestion Pipeline:                                              |  |
|  | - Helmet Security Headers       - CORS Policies                             |  |
|  | - Express Rate Limiting         - Morgan Request Logger                     |  |
|  | - Multer Image MIME Sanitizer   - Zod Body & Query Validation               |  |
|  +-----------------------------------------------------------------------------+  |
|                                        │                                          |
|                                        ▼                                          |
|  +-------------------+  +--------------------+  +-------------------------------+  |
|  |   Public Routes   |  | Authentication API |  |   Protected Admin Routes      |  |
|  |   - /api/products |  |   - /api/auth/login|  |   (JWT Guard + Role Checks)   |  |
|  |   - /api/services |  |   - /api/auth/me   |  |   - /api/admin/dashboard      |  |
|  |   - /api/enquiries|  |   - /api/auth/logout|  |   - /api/admin/products/:id   |  |
|  |   - /api/settings |  +--------------------+  |   - /api/admin/enquiries/:id  |  |
|  +-------------------+                          |   - /api/admin/settings       |  |
|                                                 +-------------------------------+  |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                                PRISMA ORM & STORAGE                               |
|                                                                                   |
|  +---------------------------------------+  +----------------------------------+  |
|  |        PostgreSQL Database            |  |      Physical Uploads System     |  |
|  | - Users & Role Authorization (Admin)  |  | - Dedicated ./uploads storage    |  |
|  | - Products, Brands, Categories        |  | - Max 5MB file size limit        |  |
|  | - Services (9 Real Business Offerings)|  | - JPG / PNG / WebP validation    |  |
|  | - Enquiries & Customer Audit Logs     |  | - Automatic unlink on delete     |  |
|  | - Gallery Images & Settings Key-Values|  |                                  |  |
|  +---------------------------------------+  +----------------------------------+  |
+-----------------------------------------------------------------------------------+
```

---

## 3. Key Design Decisions

### 3.1 Strict Automotive Branding (Premium Hybrid)
- **Palette**: Deep Charcoal (`#111315`), Pure Dark (`#090B0D`), Electric Blue (`#168BFF`), Metallic Silver (`#BFC5CC`), Secondary Grey (`#9299A2`).
- **Typography**: Dual font hierarchy pairing `Rajdhani` (authoritative, high-torque automotive headings) with `Inter` (neutral, legible body typography).
- **Logo**: Custom SVG emblem combining an automotive battery silhouette, top terminal posts (+/-), reinforced chassis shield, and an electric spark bolt.

### 3.2 Dynamic Configurable Business Settings
Per business requirements, no fabricated phone numbers, exact addresses, or emails are hardcoded into frontend components. 
- All contact information, operating hours, WhatsApp business toggles, and hero texts originate from PostgreSQL via the `business_settings` table.
- WhatsApp Business actions remain automatically disabled across the public UI until the owner supplies and verifies the phone number in the admin dashboard.

### 3.3 Security & Role-Based Authorization
- **SuperAdmin vs. Admin**: SuperAdmins retain full rights to create, update, or revoke access for workshop staff.
- **JWT Tokens**: Signed with HMAC-SHA256 containing user ID and role, verified on every protected route.
- **Password Protection**: Salted Bcrypt hashing with a cost factor of 10.
- **Defensive Error Handling**: Generic safe error messages returned to clients in production to prevent information disclosure.
