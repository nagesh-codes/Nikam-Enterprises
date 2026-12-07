# Nikam Enterprises — Full-Stack Electronics E-Commerce Platform

A complete, production-ready electronics store built with **React (Vite + Tailwind CSS)**, **Spring Boot 3 (Java 21 + Spring Security + JWT)**, and **PostgreSQL (Neon)**, ready for local development and cloud deployment on **Render** via **GitHub**.

---

## Features

- **Customer Storefront**:
  - Hero showcase, categories strip with icons, featured deals, and brand warranty badges
  - Live search, category filter, brand filter, price range filter, sorting, and pagination
  - Product Detail view with technical specs, stock availability, warranty info, and verified customer reviews
  - Guest & authenticated shopping cart with automatic merge upon login
  - Promo codes (`NIKAM10` for 10% OFF, `TECH500` for ₹500 OFF above ₹5,000)
  - Wishlist, Checkout (UPI / Card / Cash on Delivery), Order History & Order Cancellation
  - Profile management & Password change
  - About Us & Contact Inquiry form (saved in PostgreSQL)
- **Full JWT Authentication & Role-Based Access**:
  - BCrypt password hashing + stateless JWT Bearer authentication
  - `CUSTOMER` and `ADMIN` roles
- **Admin Control Center (`/admin`)**:
  - Live revenue, order, product, and user KPIs
  - Full Product CRUD (Create, Edit, Delete)
  - Order status management (`PENDING` → `CONFIRMED` → `SHIPPED` → `DELIVERED` / `CANCELLED`)
  - Customer inquiry inbox

---

## Demo Accounts (Seeded Automatically on First Run)

| Role     | Email                         | Password       |
| -------- | ----------------------------- | -------------- |
| Customer | `customer@nikamenterprises.com` | `Customer@123` |
| Admin    | `admin@nikamenterprises.com`    | `Admin@123`    |

---

## Project Structure

```text
├── backend/                  # Spring Boot 3 + Java 21 + PostgreSQL + JWT
│   ├── src/main/java/com/nikamenterprises/...
│   ├── src/main/resources/application.properties
│   ├── Dockerfile            # Multi-stage Docker build for Render
│   ├── .env.example
│   └── pom.xml
├── frontend/                 # React 18 + Vite + Tailwind CSS v4
│   ├── public/_redirects     # SPA fallback routing for Render Static Site
│   ├── src/...
│   ├── .env.example
│   └── package.json
├── database/
│   └── schema.sql            # Reference PostgreSQL schema
├── .gitignore
├── render.yaml               # Render Blueprint for Backend + Frontend
└── README.md
```

---

## How to Run Locally

### Prerequisites
- **Java 21+** (JDK 21 or 22)
- **Node.js 20+** & **npm**
- **Neon PostgreSQL** (or local PostgreSQL 15+)

### 1. Configure & Start the Backend (Spring Boot + PostgreSQL)
1. Update `backend/.env` with your `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`.
2. Run the backend using the included Maven wrapper:
   ```powershell
   cd backend
   .\mvnw.cmd spring-boot:run
   ```
   - Tables, demo users, 8 categories, and 19 electronics products are created automatically on first startup.
   - API runs at `http://localhost:8080` (health check: `http://localhost:8080/api/health`).

### 2. Configure & Start the Frontend (React + Vite)
1. Ensure `frontend/.env` has:
   ```env
   VITE_API_URL=http://localhost:8080/api
   ```
2. Install dependencies & start dev server:
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
3. Open `http://localhost:5174` (or `5173`) in your browser.

---

## How to Deploy on Render Using GitHub

### Step 1: Push Code to GitHub
```bash
git init
git add .
git commit -m "Nikam Enterprises Electronics Store"
git branch -M main
git remote add origin https://github.com/<your-username>/nikam-enterprises.git
git push -u origin main
```
*(Your `.gitignore` automatically keeps `.env`, `node_modules/`, `dist/`, and `target/` out of GitHub so database credentials are never leaked.)*

### Step 2: Deploy Backend & Frontend on Render
1. Go to [Render Dashboard](https://dashboard.render.com/) → **New +** → **Blueprint** and select your GitHub repository (`render.yaml` is detected automatically).
2. Fill in the prompted environment variables:
   - On `nikam-enterprises-api`:
     - `DB_URL`: `jdbc:postgresql://<your-neon-host>:5432/neondb?sslmode=require&channel_binding=require`
     - `DB_USERNAME`: `neondb_owner`
     - `DB_PASSWORD`: `<your-neon-password>`
     - `CORS_ALLOWED_ORIGINS`: `https://<your-frontend>.onrender.com`
   - On `nikam-enterprises-web`:
     - `VITE_API_URL`: `https://<your-backend>.onrender.com/api`
3. Once both services are live, ensure `CORS_ALLOWED_ORIGINS` on the backend matches your exact Render frontend URL (with `https://` and no trailing slash).
