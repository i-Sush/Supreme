# Supreme Batteries – REST API Documentation

Base URL: `http://localhost:5000/api` (Development) or `/api` (Production reverse-proxied)

All endpoints accept and return `application/json` unless otherwise specified for file uploads (`multipart/form-data`).

---

## 1. Authentication Header
For all protected `/api/admin/*` endpoints, provide the JWT token in the `Authorization` header:
```http
Authorization: Bearer <your_jwt_token>
```

---

## 2. Public Endpoints

### 2.1 Health Check
- **`GET /health`**
- Returns server runtime status, location, and timestamp.
- **Response `200 OK`**:
```json
{
  "status": "online",
  "service": "Supreme Batteries API",
  "location": "Kagal, Kolhapur",
  "timestamp": "2026-11-17T11:38:14.370Z"
}
```

### 2.2 Products
- **`GET /products`**
- Query Parameters:
  - `search` (string)
  - `brand` (string - brand slug)
  - `category` (string - category slug)
  - `available` (boolean - "true" / "false")
  - `featured` (boolean - "true" / "false")
  - `page` (number, default: 1)
  - `limit` (number, default: 12)
- **Response `200 OK`**:
```json
{
  "success": true,
  "data": {
    "products": [...],
    "pagination": { "total": 6, "page": 1, "limit": 12, "totalPages": 1 }
  }
}
```

- **`GET /products/:slug`**
- Returns single product details with related battery products.
- **Response `200 OK`**:
```json
{
  "success": true,
  "data": {
    "product": { ... },
    "relatedProducts": [ ... ]
  }
}
```

### 2.3 Brands
- **`GET /brands`**
- Returns all active battery brands (Amaron, Powerzone, Skytech) with published product counts.

### 2.4 Categories
- **`GET /categories`**
- Returns all active battery categories (Two-wheeler, Four-wheeler, Tractor, Inverter, Commercial) with product counts.

### 2.5 Services
- **`GET /services`**
- Returns all 9 workshop services.
- **`GET /services/:slug`**
- Returns details of a specific service.

### 2.6 Gallery
- **`GET /gallery`**
- Query Parameters: `category` (optional, e.g. "Workshop", "Repairs", "Batteries", "Vehicles")
- Returns published photographs.

### 2.7 Testimonials
- **`GET /testimonials`**
- Returns published genuine customer reviews.

### 2.8 Business Settings
- **`GET /settings`**
- Returns public business settings (name, address, hours, WhatsApp number, WhatsApp enabled flag, hero texts) and active social links.

### 2.9 Customer Enquiries
- **`POST /enquiries`**
- Rate limited: 10 submissions per 10 minutes per IP.
- **Request Body**:
```json
{
  "customerName": "Ramesh Patil",
  "phone": "9876543210",
  "email": "ramesh@example.com",
  "serviceInterested": "Car Battery Sales",
  "vehicleType": "Maruti Swift",
  "message": "Looking for Amaron 35Ah battery replacement quote and fitment in Kagal."
}
```
- **Response `201 Created`**:
```json
{
  "success": true,
  "message": "Thank you! Your enquiry has been received. Our team at Supreme Batteries will get back to you shortly.",
  "data": {
    "id": "cmwkmd4pl0000s4v5a08lv4em",
    "createdAt": "2026-11-17T11:38:52.569Z"
  }
}
```

---

## 3. Admin Authentication Endpoints

### 3.1 Login
- **`POST /auth/login`**
- Rate limited: 15 attempts per 15 minutes.
- **Request Body**:
```json
{
  "email": "admin@supremebatteries.com",
  "password": "Admin@Supreme2026!"
}
```
- **Response `200 OK`**:
```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
    "user": {
      "id": "cmwkm...",
      "email": "admin@supremebatteries.com",
      "name": "Supreme Admin",
      "role": "SUPERADMIN"
    }
  }
}
```

### 3.2 Get Current User
- **`GET /auth/me`** (Protected)
- Returns authenticated user profile and permissions.

### 3.3 Logout
- **`POST /auth/logout`**

---

## 4. Protected Admin Endpoints

### 4.1 Dashboard
- **`GET /admin/dashboard`**
- Returns real database counts (`totalProducts`, `totalServices`, `totalEnquiries`, `pendingEnquiries`, `totalBrands`, `totalCategories`), recent enquiries list, and recent products list.

### 4.2 Product Operations
- **`GET /admin/products`** (Pagination & filters)
- **`GET /admin/products/:id`**
- **`POST /admin/products`** (Creates new battery product)
- **`PUT /admin/products/:id`** (Updates product fields, specs, vehicle compatibility, or stock status)
- **`DELETE /admin/products/:id`** (Deletes record and unlinks uploaded photo)

### 4.3 Brand Operations
- **`GET /admin/brands`**
- **`POST /admin/brands`**
- **`PUT /admin/brands/:id`**
- **`DELETE /admin/brands/:id`**

### 4.4 Category Operations
- **`GET /admin/categories`**
- **`POST /admin/categories`**
- **`PUT /admin/categories/:id`**
- **`DELETE /admin/categories/:id`**

### 4.5 Service Operations
- **`GET /admin/services`**
- **`POST /admin/services`**
- **`PUT /admin/services/:id`**
- **`DELETE /admin/services/:id`**

### 4.6 Enquiry Operations
- **`GET /admin/enquiries`** (Query params: `status`, `search`, `page`, `limit`)
- **`GET /admin/enquiries/:id`**
- **`PATCH /admin/enquiries/:id`**
  - Body: `{ "status": "CONTACTED" | "COMPLETED" | "REJECTED", "adminNotes": "string" }`
- **`DELETE /admin/enquiries/:id`**

### 4.7 Gallery Operations
- **`GET /admin/gallery`**
- **`POST /admin/gallery`**
- **`DELETE /admin/gallery/:id`**

### 4.8 Testimonial Operations
- **`GET /admin/testimonials`**
- **`POST /admin/testimonials`**
- **`PUT /admin/testimonials/:id`**
- **`DELETE /admin/testimonials/:id`**

### 4.9 Business Settings Operations
- **`GET /admin/settings`**
- **`PUT /admin/settings`**
  - Body: `{ "settings": { "key": "value", ... }, "socialLinks": [ ... ] }`

### 4.10 Image Uploads
- **`POST /admin/upload`**
  - Content-Type: `multipart/form-data`
  - Field: `image` (max 5MB, JPG/PNG/WebP)
  - Returns: `{ "url": "/uploads/filename.ext" }`
- **`POST /admin/upload/delete`**
  - Body: `{ "path": "/uploads/filename.ext" }`
  - Safely deletes the physical file from the storage folder.

### 4.11 User Management (Role: `SUPERADMIN` Only)
- **`GET /admin/users`**
- **`POST /admin/users`**
- **`PUT /admin/users/:id`**
- **`DELETE /admin/users/:id`**
