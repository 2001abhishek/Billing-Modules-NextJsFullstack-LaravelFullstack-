# Billing App

Shop billing module — Laravel + React (Vite) + MySQL

## Setup

```bash
# 1. Install dependencies
composer install
npm install

# 2. Environment
cp .env.example .env
php artisan key:generate
```

Edit `.env` — set your DB credentials:

```
DB_HOST=127.0.0.1
DB_DATABASE=billing_app
DB_USERNAME=root
DB_PASSWORD=
```

Create the `billing_app` database in MySQL, then:

```bash
# 3. Migrate & seed
php artisan migrate --seed

# 4. Run
php artisan serve
npm run dev
```

Open **http://localhost:8000**
