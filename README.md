# SanoBazar

SanoBazar is a React + Vite storefront with an Express and MongoDB REST API.

## Requirements

- Node.js 20 or newer
- MongoDB running locally, or a MongoDB Atlas connection string

## Run the backend and seed products

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run seed
npm run dev
```

Set `MONGODB_URI` and a private `JWT_SECRET` of at least 32 characters in `backend/.env` before seeding. The seed command inserts or updates the eight storefront demo products without resetting their stock. The API listens on port `5000` by default. `CORS_ORIGIN` accepts a comma-separated list of frontend origins; local defaults include ports `5173` and `5174`.

## Run the frontend

In a second terminal from the project root, run:

```powershell
npm install
npm run dev
```

The Products page loads its products from the API. Signup, login, and the protected Profile page use backend JWT authentication. Signed-in customers can check out from the cart and view their order history in their profile. Set `VITE_API_URL` in a root `.env` file only if your API is not at `http://localhost:5000/api`. Never commit `.env` files.

Firebase has been removed. Existing Firebase accounts are not migrated; users need to sign up again to create accounts in MongoDB.

## API

- `GET /api/health` — API and database connection status
- `POST /api/auth/signup` — create an account (`name`, `email`, `password`)
- `POST /api/auth/login` — authenticate (`email`, `password`)
- `GET /api/auth/me` — current account (Bearer token required)
- `GET /api/products` — list active products; optional `category` and `search` query parameters
- `GET /api/products/:id` — active product details
- `GET /api/orders` — signed-in user's order history (Bearer token required)
- `POST /api/orders` — create an order (Bearer token required; `items` with `productId` and `quantity`, plus `shippingAddress` fields `fullName`, `address`, `city`, `postalCode`, and `country`)

Product documents can be added to MongoDB with `slug`, `name`, `price`, and one of the categories `men`, `women`, `shoes`, or `accessories`. Order totals are calculated by the API using current product prices. Payment processing and inventory deduction are not implemented.
