# Business Cards API (Node.js + MongoDB)

A RESTful backend API for a business card management platform. Users can
register, authenticate, and create digital business cards. Admin users
can manage system-level data such as unique business card numbers.

------------------------------------------------------------------------

## 🚀 Overview

This project is a Node.js + Express + MongoDB API that allows:

-   User authentication with JWT
-   Role-based access (User / Business / Admin)
-   Creating and managing business cards
-   Liking and interacting with cards
-   Admin-level control over system fields

------------------------------------------------------------------------

## 🧰 Tech Stack

-   Node.js
-   Express.js
-   TypeScript
-   MongoDB (Mongoose)
-   JWT Authentication (jose)
-   bcrypt (password hashing)
-   Zod (validation)
-   Pino (logging)

------------------------------------------------------------------------

## 📦 Installation

### 1. Install dependencies

``` bash
pnpm install
```

------------------------------------------------------------------------

## ▶️ Running the project

### Development

``` bash
pnpm dev
```

### Test

``` bash
pnpm test
```

### Production

``` bash
pnpm prod
```

------------------------------------------------------------------------

## ⚙️ Environment Variables

Create a `.env` file:

``` env
PORT=3000
NODE_ENV=development
DB_CONNECTION_STRING=mongodb://localhost:27017/business_cards
JWT_SECRET=your_secret
LOG_LEVEL=debug
```

------------------------------------------------------------------------

## 🔐 Authentication

Use JWT Bearer Token:

``` http
Authorization: Bearer <token>
```

------------------------------------------------------------------------

## 🧾 API Endpoints

### Users

-   POST /api/v1/users/register
-   POST /api/v1/users/login
-   GET /api/v1/users/:id

### Cards

-   GET /api/v1/cards
-   POST /api/v1/cards
-   GET /api/v1/cards/my-cards
-   GET /api/v1/cards/:id
-   PUT /api/v1/cards/:id
-   PATCH /api/v1/cards/:id/like
-   DELETE /api/v1/cards/:id

### Admin

-   PATCH /api/v1/cards/:id/biz-number

------------------------------------------------------------------------

## 🗄️ MongoDB

Local: mongodb://localhost:27017/business_cards

Or MongoDB Atlas cloud cluster.

------------------------------------------------------------------------

## 🔥 Features

-   JWT authentication
-   Password hashing (bcrypt)
-   Login attempt limiting (security lock)
-   Role-based access control
-   Unique business numbers per card
-   Structured logging (Pino)
