# Spice Table Restaurant

A complete full-stack restaurant ordering and management website built with React, Node.js, Express, MongoDB, JWT authentication, and Nodemailer.

## Features

- Modern responsive restaurant storefront for Desi food and fast food
- Menu search and category filtering
- Cart, checkout, cash-on-delivery and online payment mode selection
- Unique order number generation and order tracking
- Signup/login with JWT
- Admin dashboard for orders, order status, food items, customers, and sales stats
- Contact form saved to MongoDB
- Confirmation email with customer, order, item, bill, delivery, and ETA details
- Seed endpoint for starter food items

## Project Structure

```text
backend/
  src/
    config/
    middleware/
    models/
    routes/
    utils/
frontend/
  src/
    api/
    components/
    context/
    pages/
```

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Copy environment files:

```bash
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

3. Update `backend/.env` with your MongoDB connection string, JWT secret, and SMTP details.

4. Seed starter food data after backend is running:

```bash
curl -X POST http://localhost:5000/api/foods/seed
```

5. Run frontend and backend together:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## Default Admin

Create a normal account from the UI, then update that user's `role` to `admin` in MongoDB:

```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

