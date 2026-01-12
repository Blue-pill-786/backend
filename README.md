# LocalServe — Local Service Booking Backend (MERN)

LocalServe is a **production-style backend API** for a local service booking platform (plumbers, electricians, gardeners, helpers, etc.).

It is designed to demonstrate **real backend engineering skills**:
authentication, role-based authorization, time-based availability, booking workflows, and provider dashboards.

This project focuses on **backend correctness and system design**, not UI polish.

---

## ✨ Features

### Authentication & Users

* JWT-based authentication
* Two roles: **Customer** and **Provider**
* Secure password hashing (bcrypt)
* Default user avatars (auto-generated)
* Protected routes with middleware-based authorization

### Service Categories

* Admin-controlled service categories (Plumber, Gardener, Helper, etc.)
* Seed script for consistent setup
* Clean category → service relationship

### Services (Provider-Only)

* Providers can create services
* Services belong to categories
* Public service listing with provider info

### Availability & Scheduling

* Providers define availability time slots
* Time-range validation
* Used as the source of truth for bookings

### Booking System

* Customers book services within provider availability
* Booking lifecycle:

  ```
  requested → accepted → completed
               ↘ cancelled
               ↘ rejected
  ```
* Double-booking prevention
* Role-based booking actions

### Booking Management

* Booking cancellation (customer or provider)
* Booking history for both roles
* Provider dashboard with:

  * Total bookings
  * Completed jobs
  * Upcoming bookings

---

## 🛠 Tech Stack

**Backend**

* Node.js
* Express
* TypeScript
* MongoDB (Atlas)
* Mongoose

**Security**

* JWT (authentication)
* bcrypt (password hashing)

**Architecture**

* Modular folder structure
* Controllers / Routes separation
* Middleware-driven authorization
* Environment-based configuration

---

## 📁 Project Structure

```
src/
  app.ts
  server.ts

  config/
    env.ts
    db.ts

  models/
    User.ts
    Category.ts
    Service.ts
    Availability.ts
    Booking.ts

  controllers/
    auth.controller.ts
    category.controller.ts
    service.controller.ts
    availability.controller.ts
    booking.controller.ts
    provider.controller.ts

  routes/
    auth.routes.ts
    category.routes.ts
    service.routes.ts
    availability.routes.ts
    booking.routes.ts
    provider.routes.ts

  middlewares/
    auth.middleware.ts

scripts/
  seedCategories.ts
```

---

## 🔐 Roles & Authorization

| Action             | Customer | Provider |
| ------------------ | -------- | -------- |
| Register / Login   | ✅        | ✅        |
| View services      | ✅        | ✅        |
| Create service     | ❌        | ✅        |
| Set availability   | ❌        | ✅        |
| Create booking     | ✅        | ❌        |
| Accept booking     | ❌        | ✅        |
| Cancel booking     | ✅ (own)  | ✅ (own)  |
| Provider dashboard | ❌        | ✅        |

All permissions are enforced **server-side**.

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd localserve-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

Create a `.env` file in the project root:

```env
PORT=4000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/localserve
JWT_SECRET=supersecretkey
```

### 4. Seed service categories

```bash
npx ts-node scripts/seedCategories.ts
```

### 5. Run the server

```bash
npm run dev
```

Server will start at:

```
http://localhost:4000
```

Health check:

```
GET /health
```

---

## 📌 API Highlights

### Auth

* `POST /auth/register`
* `POST /auth/login`
* `GET /auth/me`

### Categories

* `GET /categories`

### Services

* `POST /services` (provider only)
* `GET /services`

### Availability

* `POST /availability` (provider only)
* `GET /availability/:providerId`

### Bookings

* `POST /bookings`
* `POST /bookings/:id/accept`
* `POST /bookings/:id/cancel`
* `GET /bookings/me`

### Provider Dashboard

* `GET /provider/dashboard`

---

## 🧠 Design Decisions

* **Image handling**: only image URLs are stored (ready for S3 / Cloudinary)
* **Time-based logic**: availability is the source of truth for bookings
* **No frontend trust**: all validation is enforced server-side
* **No over-engineering**: single service, clean REST API, readable code
* **Scalable foundations**: easy to extend with payments, notifications, or admin roles

---

## 🔮 Possible Extensions

* Payment integration
* Booking audit logs
* Notifications (email / push)
* Admin dashboard
* Reviews & ratings
* Frontend (React / Next.js)

---

## 🎯 Why This Project

This project was built to demonstrate:

* real-world backend problem solving
* clean data modeling
* role-based systems
* time-based workflows
* production-ready architecture

It reflects how backend services are built and maintained in real teams.

---


## 🌍 Live API

Base URL:  
https://backend-07hg.onrender.com

Health check:  
GET /health


## 👤 Author

Built by **Ubair**
Aspiring Backend Engineer

---

## 📄 License

MIT
