# Supreme Batteries – Database Documentation

## 1. Database Architecture
The application uses **PostgreSQL** configured through **Prisma ORM**. All tables utilize strict constraints, foreign keys, timestamps, indexes on frequently queried columns, and enumerated data types.

---

## 2. Entity Relationship Overview

```
+---------------+           +---------------+           +--------------------+
|    brands     | 1       * |   products    | *       1 |     categories     |
+---------------+-----------+---------------+-----------+--------------------+
| id (PK)       |           | id (PK)       |           | id (PK)            |
| name (UQ)     |           | name          |           | name (UQ)          |
| slug (UQ)     |           | slug (UQ)     |           | slug (UQ)          |
| description   |           | brandId (FK)  |           | description        |
| logoUrl       |           | categoryId(FK)|           | icon               |
| websiteUrl    |           | description   |           | isActive           |
| isActive      |           | imageUrl      |           | sortOrder          |
| sortOrder     |           | specifications|           | createdAt          |
| createdAt     |           | compatibility |           | updatedAt          |
| updatedAt     |           | isAvailable   |           +--------------------+
+---------------+           | isPublished   |
                            | price         |
                            | warrantyMonths|
                            | capacityAh    |
                            | voltage       |
                            | createdAt     |
                            | updatedAt     |
                            +---------------+

+-------------------+   +--------------------+   +------------------------+
|     services      |   |     enquiries      |   |     gallery_images     |
+-------------------+   +--------------------+   +------------------------+
| id (PK)           |   | id (PK)            |   | id (PK)                |
| name              |   | customerName       |   | title                  |
| slug (UQ)         |   | phone              |   | description            |
| category          |   | email              |   | imageUrl               |
| description       |   | serviceInterested  |   | category               |
| shortDescription  |   | vehicleType        |   | isPublished            |
| icon              |   | message            |   | sortOrder              |
| imageUrl          |   | status (ENUM)      |   | createdAt              |
| isFeatured        |   | adminNotes         |   | updatedAt              |
| isPublished       |   | createdAt          |   +------------------------+
| sortOrder         |   | updatedAt          |
| createdAt         |   +--------------------+
| updatedAt         |
+-------------------+

+------------------------+   +-------------------+   +--------------------+
|   business_settings    |   |   social_links    |   |       users        |
+------------------------+   +-------------------+   +--------------------+
| id (PK)                |   | id (PK)           |   | id (PK)            |
| key (UQ)               |   | platform          |   | email (UQ)         |
| value                  |   | url               |   | passwordHash       |
| group                  |   | icon              |   | name               |
| updatedAt              |   | isActive          |   | role (ENUM)        |
+------------------------+   | sortOrder         |   | isActive           |
                             | createdAt         |   | lastLoginAt        |
+------------------------+   | updatedAt         |   | createdAt          |
|      testimonials      |   +-------------------+   | updatedAt          |
+------------------------+                           +--------------------+
| id (PK)                |
| customerName           |
| customerDesignation    |
| rating (Int 1-5)       |
| content                |
| vehicleOrBatteryModel  |
| isPublished            |
| createdAt              |
| updatedAt              |
+------------------------+
```

---

## 3. Enumerated Types

### `Role`
- `ADMIN`: Standard administrative operations (products, brands, categories, services, enquiries, gallery, testimonials).
- `SUPERADMIN`: Complete administrative authority, including user management and system settings.

### `EnquiryStatus`
- `PENDING`: Newly submitted customer inquiry awaiting workshop review.
- `CONTACTED`: Workshop staff has phoned or messaged the customer.
- `COMPLETED`: Sale, battery fitment, or repair task finalized.
- `REJECTED`: Disqualified, spam, or invalid enquiry.

---

## 4. Models Detailed Specification

### 4.1 `users`
| Column | Type | Attributes | Description |
|---|---|---|---|
| `id` | TEXT | PRIMARY KEY | CUID unique identifier |
| `email` | TEXT | UNIQUE, NOT NULL | Staff administrator login email |
| `passwordHash` | TEXT | NOT NULL | Bcrypt salted hash (cost factor 10) |
| `name` | TEXT | NOT NULL | Full name of administrator |
| `role` | Role | DEFAULT 'ADMIN' | Role (ADMIN / SUPERADMIN) |
| `isActive` | BOOLEAN | DEFAULT true | Account status switch |
| `lastLoginAt` | TIMESTAMP | NULLABLE | Timestamp of last successful session |
| `createdAt` | TIMESTAMP | DEFAULT NOW() | Record creation date |
| `updatedAt` | TIMESTAMP | ON UPDATE | Record last modification date |

### 4.2 `brands`
| Column | Type | Attributes | Description |
|---|---|---|---|
| `id` | TEXT | PRIMARY KEY | Unique ID |
| `name` | TEXT | UNIQUE, NOT NULL | Brand title (e.g. Amaron, Powerzone, Skytech) |
| `slug` | TEXT | UNIQUE, NOT NULL | SEO URL slug |
| `description` | TEXT | NULLABLE | Brand overview & technology notes |
| `logoUrl` | TEXT | NULLABLE | Image path / brand emblem |
| `websiteUrl` | TEXT | NULLABLE | Official manufacturer link |
| `isActive` | BOOLEAN | DEFAULT true | Visibility toggle |
| `sortOrder` | INTEGER | DEFAULT 0 | Custom display ranking |

### 4.3 `categories`
| Column | Type | Attributes | Description |
|---|---|---|---|
| `id` | TEXT | PRIMARY KEY | Unique ID |
| `name` | TEXT | UNIQUE, NOT NULL | Classification title (e.g. Tractor Batteries) |
| `slug` | TEXT | UNIQUE, NOT NULL | URL-safe slug |
| `description` | TEXT | NULLABLE | Category description |
| `icon` | TEXT | NULLABLE | UI icon identifier (e.g. Bike, Car, Tractor, Truck, Zap) |
| `isActive` | BOOLEAN | DEFAULT true | Visibility toggle |
| `sortOrder` | INTEGER | DEFAULT 0 | Display priority |

### 4.4 `products`
| Column | Type | Attributes | Description |
|---|---|---|---|
| `id` | TEXT | PRIMARY KEY | Unique ID |
| `name` | TEXT | NOT NULL | Battery model name |
| `slug` | TEXT | UNIQUE, NOT NULL | SEO URL identifier |
| `brandId` | TEXT | FOREIGN KEY (brands) | Associated battery brand |
| `categoryId` | TEXT | FOREIGN KEY (categories) | Vehicle classification |
| `description` | TEXT | NOT NULL | Detailed battery specifications |
| `shortDescription` | TEXT | NULLABLE | Quick subtitle |
| `imageUrl` | TEXT | NOT NULL | Main product image path |
| `galleryImages` | JSONB | DEFAULT '[]' | Additional photo URLs |
| `specifications` | JSONB | DEFAULT '{}' | Key-value dictionary of electrical specs |
| `vehicleCompatibility` | JSONB | DEFAULT '[]' | List of vehicle models |
| `isAvailable` | BOOLEAN | DEFAULT true | In-stock indicator |
| `isFeatured` | BOOLEAN | DEFAULT false | Highlighted on homepage |
| `isPublished` | BOOLEAN | DEFAULT true | Visibility toggle |
| `price` | DECIMAL(10,2)| NULLABLE | Optional pricing |
| `warrantyMonths` | INTEGER | DEFAULT 24 | Guarantee duration |
| `capacityAh` | TEXT | NULLABLE | Rated capacity (e.g. 35 Ah, 88 Ah) |
| `voltage` | TEXT | DEFAULT '12V' | Nominal voltage (12V / 24V) |

### 4.5 `services`
Represents the 9 authentic services offered by Supreme Batteries:
1. Two-Wheeler Repair Work
2. Selected Four-Wheeler Repair Work
3. Car Battery Sales
4. Bike Battery Sales
5. Armature Work
6. Inverter-Related Work
7. Battery Charging
8. Tractor-Related Battery Work
9. Transport Vehicle-Related Battery Work

### 4.6 `enquiries`
Stores customer inquiries submitted via public contact forms and product booking links.
- `customerName`, `phone`, `email`, `serviceInterested`, `vehicleType`, `message`, `status`, `adminNotes`.

### 4.7 `business_settings`
Dynamic key-value pairs (`key`, `value`, `group`) powering business metadata (phone, WhatsApp enabled flag, Kagal address, hero copy, father's experience narrative).

---

## 5. Seed Execution
Run the automated seed command to populate the initial SuperAdmin account, brands, categories, services, and default settings:
```bash
npm run db:seed
```
Default credentials:
- **Email**: `admin@supremebatteries.com`
- **Password**: `Admin@Supreme2026!`
