# Supreme Batteries – Production Deployment Guide (Ubuntu Linux)

This guide provides end-to-end instructions for deploying Supreme Batteries on a fresh **Ubuntu 22.04 / 24.04 LTS** server using **Node.js, PostgreSQL, Nginx, PM2, and Let's Encrypt SSL**.

---

## 1. Server Prerequisites & Initial Hardening

Connect to your Ubuntu server via SSH:
```bash
ssh root@your-server-ip
```

Update system repositories and install core utilities:
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git ufw build-essential
```

Configure basic firewall (UFW):
```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow http
sudo ufw allow https
sudo ufw enable
```

---

## 2. Install Node.js (v20+ LTS)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v # Should display v20.x.x
npm -v
```

Install PM2 globally to manage the backend process:
```bash
sudo npm install -g pm2
```

---

## 3. Install and Configure PostgreSQL

Install PostgreSQL and contrib package:
```bash
sudo apt install -y postgresql postgresql-contrib
sudo systemctl enable postgresql
sudo systemctl start postgresql
```

Create production database and user:
```bash
sudo -u postgres psql
```

Inside the PostgreSQL prompt:
```sql
CREATE DATABASE supreme_batteries_prod;
CREATE USER supreme_user WITH ENCRYPTED PASSWORD 'ReplaceWithStrongSecurePassword123!';
GRANT ALL PRIVILEGES ON DATABASE supreme_batteries_prod TO supreme_user;
\q
```

---

## 4. Deploy Application Code

Clone the repository to `/var/www/supreme-batteries`:
```bash
sudo mkdir -p /var/www/supreme-batteries
sudo chown -R $USER:$USER /var/www/supreme-batteries
git clone <your-git-repository-url> /var/www/supreme-batteries
cd /var/www/supreme-batteries
```

### 4.1 Backend Setup
```bash
cd /var/www/supreme-batteries/backend
npm install --production=false
```

Create the production environment file:
```bash
nano .env
```
Add the production configuration:
```env
DATABASE_URL="postgresql://supreme_user:ReplaceWithStrongSecurePassword123!@localhost:5432/supreme_batteries_prod?schema=public"
PORT=5000
NODE_ENV=production
CLIENT_URL=https://yourdomain.com
JWT_SECRET="GenerateA64CharRandomSecretKeyForProductionSecurity"
JWT_EXPIRES_IN="7d"
UPLOAD_DIR="/var/www/supreme-batteries/backend/uploads"
MAX_FILE_SIZE=5242880
```

Create the uploads directory and set permissions:
```bash
mkdir -p uploads
chmod 755 uploads
```

Run Prisma migrations and database seed:
```bash
npx prisma migrate deploy
npx tsx prisma/seed.ts
```

Compile TypeScript backend to JavaScript:
```bash
npm run build
```

Start the backend with PM2:
```bash
pm2 start dist/server.js --name "supreme-backend"
pm2 save
pm2 startup
# Follow the printed instruction to enable automatic reboot recovery
```

### 4.2 Frontend Setup & Production Build
```bash
cd /var/www/supreme-batteries/frontend
npm install
npm run build
```
The compiled SPA assets will reside in `/var/www/supreme-batteries/frontend/dist`.

---

## 5. Configure Nginx Reverse Proxy

Install Nginx:
```bash
sudo apt install -y nginx
sudo systemctl enable nginx
sudo systemctl start nginx
```

Create an Nginx server block:
```bash
sudo nano /etc/nginx/sites-available/supreme-batteries
```

Paste the following configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Frontend Single Page Application
    root /var/www/supreme-batteries/frontend/dist;
    index index.html;

    # Static file caching
    location ~* \.(?:ico|css|js|gif|jpe?g|png|svg|woff2?|eot|ttf|otf)$ {
        expires 6M;
        access_log off;
        add_header Cache-Control "public, max-age=15552000, immutable";
    }

    # Uploaded image files
    location /uploads/ {
        alias /var/www/supreme-batteries/backend/uploads/;
        expires 30d;
        access_log off;
        add_header Cache-Control "public";
    }

    # API Reverse Proxy
    location /api/ {
        proxy_pass http://127.0.0.1:5000/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        client_max_body_size 10M;
    }

    # SPA Client Routing fallback
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Enable site and test Nginx configuration:
```bash
sudo ln -s /etc/nginx/sites-available/supreme-batteries /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

---

## 6. Secure with Let's Encrypt SSL (HTTPS)

Install Certbot:
```bash
sudo apt install -y certbot python3-certbot-nginx
```

Obtain and configure the SSL certificate automatically:
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Test automatic SSL renewal:
```bash
sudo certbot renew --dry-run
```

---

## 7. Automated Backups (PostgreSQL)

Create an automated daily database backup script:
```bash
sudo mkdir -p /var/backups/supreme-batteries
sudo nano /usr/local/bin/backup-supreme-db.sh
```

Add:
```bash
#!/bin/bash
BACKUP_DIR="/var/backups/supreme-batteries"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
pg_dump -U postgres -d supreme_batteries_prod | gzip > "$BACKUP_DIR/db_backup_$TIMESTAMP.sql.gz"
# Keep only last 14 days of backups
find "$BACKUP_DIR" -type f -name "*.sql.gz" -mtime +14 -delete
```

Make executable and register with cron:
```bash
sudo chmod +x /usr/local/bin/backup-supreme-db.sh
(crontab -l 2>/dev/null; echo "0 3 * * * /usr/local/bin/backup-supreme-db.sh") | crontab -
```
