# Business Cards API (Node.js + MongoDB)

A RESTful backend API for a business card management platform. Users can
register, authenticate, and create digital business cards. Admin users
can manage system-level data such as unique business card numbers.

---

## 🚀 Overview

This project is a Node.js + Express + MongoDB API that allows:

* User authentication with JWT
* Role-based access (User / Business / Admin)
* Creating and managing business cards
* Liking and interacting with cards
* Admin-level control over system fields

---

## 🧰 Tech Stack

* Node.js
* Express.js
* TypeScript
* MongoDB (Mongoose)
* JWT Authentication (jose)
* bcrypt (password hashing)
* Zod (validation)
* Pino (logging)

---

## 📦 Installation

```bash
pnpm install
```

---

## ⚙️ Environment Setup (IMPORTANT)

This project uses **dotenvx with multiple environment files**.

Before running the project, you must create the following files:

```bash
src/config/.env
src/config/.env.development
src/config/.env.test
src/config/.env.production
```

### Example `.env`

```env
PORT=3000
NODE_ENV=development
DB_CONNECTION_STRING=mongodb://localhost:27017/biz_cards_dev
JWT_SECRET=your_secret_here
LOG_LEVEL=debug
```

> 💡 You can copy `.env.example` if provided and adjust values.

⚠️ If these files are missing, the project will not run.

---

## ▶️ Running the project

### 🧪 Development

```bash
pnpm dev
```

Uses:

* `.env.development`
* `.env`

Runs with:

* hot reload (tsx --watch)
* pretty logs (pino-pretty)

---

### 🧪 Test

```bash
pnpm test
```

Uses:

* `.env.test`
* `.env`

---

### 🚀 Production

```bash
pnpm prod
```

Uses:

* `.env.production`
* `.env`

---

## 🔐 Authentication

Use JWT Bearer Token:

```http
Authorization: Bearer <token>
```

---

## 🧾 API Endpoints

### Users

* POST /api/v1/users/register
* POST /api/v1/users/login
* GET /api/v1/users/:id

### Cards

* GET /api/v1/cards
* POST /api/v1/cards
* GET /api/v1/cards/my-cards
* GET /api/v1/cards/:id
* PUT /api/v1/cards/:id
* PATCH /api/v1/cards/:id/like
* DELETE /api/v1/cards/:id

### Admin

* PATCH /api/v1/cards/:id/biz-number

---

## 🧪 API Testing (REST Client / Postman)

The project includes a ready-to-use REST file with full request examples:

* User creation (admin, business, regular users)
* Login flows
* Cards CRUD
* Like / Unlike
* Admin actions

👉 Use it with:

* VSCode REST Client extension
* Postman (manual import)

Make sure to replace:

```http
Authorization: Bearer YOUR_TOKEN_HERE
```

with a valid token from login.

---

## 🗄️ MongoDB

Local:

```bash
mongodb://localhost:27017/business_cards
```

Or use MongoDB Atlas cloud cluster.

---

## 🔥 Features

* JWT authentication
* Password hashing (bcrypt)
* Login attempt limiting (security lock)
* Role-based access control
* Unique business numbers per card
* Structured logging (Pino)

---

## 📌 Notes

* This project is configured for **multi-environment setups**
* Uses **dotenvx** instead of standard dotenv
* Logging is optimized for development readability

---
