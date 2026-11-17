# Supreme Batteries – Local Startup Guide

Follow this step-by-step guide to run the complete Supreme Batteries full-stack web application locally.

---

## 1. Prerequisites & Required Software

Ensure you have the following installed on your operating system (Windows, macOS, or Linux):

1. **Node.js**: v18.0.0 or higher (v20+ or v24 LTS recommended). Verify:
   ```bash
   node -v
   npm -v
   ```
2. **PostgreSQL**: v14.0 or higher (v18 running locally). Verify PostgreSQL is running on port `5432`:
   ```bash
   # Windows PowerShell
   Get-Service -Name *postgres*
   
   # Linux / macOS
   sudo systemctl status postgresql
   ```
3. **Git**: Required for version control.

---

## 2. Database Creation (PostgreSQL)

1. Open your PostgreSQL interactive shell or PgAdmin:
   ```bash
   psql -U postgres -h localhost
   ```
2. Create the dedicated database for Supreme Batteries:
   ```sql
   CREATE DATABASE supreme_batteries;
   ```
3. Confirm the database exists:
   ```sql
   \l
   ```

---

## 3. Environment Variables Configuration

### 3.1 Backend Environment Configuration
Navigate to `backend/` and verify or copy `.env.example` to `.env`:
```bash
cd backend
cp .env.example .env
```
Ensure your database credentials match your local PostgreSQL configuration:
```env
DATABASE_URL="postgresql://postgres:Admin@123@localhost:5432/supreme_batteries?schema=public"
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET="supreme_batteries_super_secret_jwt_key_2026_kagal_kolhapur_automotive"
JWT_EXPIRES_IN="7d"
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE=5242880
```

---

## 4. Install Dependencies

Install all dependencies across the entire monorepo with one root command:
```bash
# In the workspace root: c:\BT\SUPREME
npm run install:all
```
Or install separately:
```bash
# Root dev tools
npm install

# Backend dependencies
cd backend && npm install

# Frontend dependencies
cd ../frontend && npm install
```

---

## 5. Database Migration & Seed

Run the Prisma migration and seed scripts from the root directory or inside `backend/`:

### Step 5.1: Synchronize Database Schema
```bash
# From workspace root
npm run db:migrate
# OR from backend/
cd backend && npx prisma db push
```

### Step 5.2: Seed Initial Data
```bash
# From workspace root
npm run db:seed
# OR from backend/
cd backend && npx tsx prisma/seed.ts
```

This will automatically create:
1. **Super Admin Account**:
   - **Email**: `admin@supremebatteries.com`
   - **Password**: `Admin@Supreme2026!`
2. **Authorized Brands**: Amaron, Powerzone, Skytech
3. **Categories**: Two-Wheeler, Four-Wheeler, Tractor, Inverter, Commercial
4. **9 Real Workshop Services**: Two-wheeler repair, four-wheeler repair, battery sales, armature work, battery charging, etc.
5. **Configurable Business Information**: Kagal, Kolhapur location, 10+ years legacy, father's experience starting at age 17.

---

## 6. Running the Application

You can launch both the backend and frontend simultaneously with a single root command:

```bash
# From workspace root (c:\BT\SUPREME)
npm run dev
```

Or run them individually in separate terminal windows:

### Terminal 1: Backend Server (Port 5000)
```bash
cd backend
npm run dev
```
- API Health Check: [http://localhost:5000/api/health](http://localhost:5000/api/health)
- Public API: [http://localhost:5000/api](http://localhost:5000/api)

### Terminal 2: Frontend Client (Port 5173)
```bash
cd frontend
npm run dev
```
- Public Website: [http://localhost:5173](http://localhost:5173)
- Admin Login: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)

---

## 7. Admin Login Access

1. Open [http://localhost:5173/admin/login](http://localhost:5173/admin/login) in your browser.
2. Sign in with the seeded credentials:
   - **Email**: `admin@supremebatteries.com`
   - **Password**: `Admin@Supreme2026!`
3. Once authenticated, you will be redirected to the **Admin Dashboard** (`/admin/dashboard`).
4. In the **Business Settings** tab (`/admin/settings`), you can:
   - Enter your actual workshop phone number.
   - Enter your WhatsApp Business number.
   - Toggle **Enable WhatsApp Buttons** to activate the WhatsApp CTA on the public site.
   - Adjust opening hours or Google Maps location links.

---

## 8. Common Troubleshooting

### 1. `fe_sendauth: no password supplied` or Authentication Failed
- Ensure the `DATABASE_URL` in `backend/.env` has the correct username and password.
- Test direct connection using `psql -U postgres -h localhost -d supreme_batteries`.

### 2. Port 5000 or 5173 already in use
- Change `PORT=5001` in `backend/.env` and update the proxy in `frontend/vite.config.ts`.

### 3. Prisma Client not found
- Run `cd backend && npx prisma generate`.

### 4. Uploaded images return 404
- Verify the `backend/uploads` directory exists. The backend automatically serves this folder at `/uploads/*`.
