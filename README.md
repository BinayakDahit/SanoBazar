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

### Create an administrator

In `backend/.env`, replace `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` with the administrator's name, email, and a private password. Never use the example password in production. From the `backend` directory, run:

```powershell
npm run create-admin
```

This creates the administrator account or promotes the matching email to administrator and sets the configured password. Sign in at `/login`; administrators are sent to `/admin` to manage products and order statuses. Regular users can sign up at `/signup`, then use `/profile` for account details and order history. Public signup always creates a customer account; only the backend's admin setup command can grant administrator access.

## Run the frontend

In a second terminal from the project root, run:

```powershell
npm install
npm run dev
```

The Products page loads its products from the API. Signup, login, and the protected Profile and Admin pages use backend JWT authentication. Signed-in customers can check out from the cart and view their order history in their profile. Administrators can add, edit, archive, and restore products and update order statuses. Set `VITE_API_URL` in a root `.env` file only if your API is not at `http://localhost:5000/api`. Never commit `.env` files.

Firebase has been removed. Existing Firebase accounts are not migrated; users need to sign up again to create accounts in MongoDB.

## API

- `GET /api/health` — API and database connection status
- `POST /api/auth/signup` — create an account (`name`, `email`, `password`)
- `POST /api/auth/login` — authenticate (`email`, `password`)
- `GET /api/auth/me` — current account (Bearer token required)
- `GET /api/admin/overview` — admin counts, product list, and recent orders (administrator token required)
- `POST /api/admin/products` — add a product (administrator token required)
- `PATCH /api/admin/products/:id` — edit or restore a product (administrator token required)
- `DELETE /api/admin/products/:id` — archive a product (administrator token required)
- `PATCH /api/admin/orders/:id/status` — update an order status (administrator token required)
- `GET /api/products` — list active products; optional `category` and `search` query parameters
- `GET /api/products/:id` — active product details
- `GET /api/orders` — signed-in user's order history (Bearer token required)
- `POST /api/orders` — create an order (Bearer token required; `items` with `productId` and `quantity`, plus `shippingAddress` fields `fullName`, `address`, `city`, `postalCode`, and `country`)

Product documents can be added to MongoDB with `slug`, `name`, `price`, and one of the categories `men`, `women`, `shoes`, or `accessories`. Order totals are calculated by the API using current product prices. Payment processing and inventory deduction are not implemented.

## Deploy on Vercel

Deploy the frontend and API as two Vercel projects from this repository:

1. Create a frontend project with the repository root as its Root Directory. Keep the Vite build command as `npm run build` and the output directory as `dist`. Add `VITE_API_URL` with the API deployment URL followed by `/api`, for example `https://your-api.vercel.app/api`.
2. Create a second project from the same repository with `backend` as its Root Directory. Vercel detects the Express app. Add `MONGODB_URI` using a MongoDB Atlas connection string, `JWT_SECRET` (at least 32 characters), and `CORS_ORIGIN` set to the frontend's production URL.
3. After both deployments succeed, add the frontend's production URL here.

To create the production administrator, run `npm run create-admin` from `backend` with `MONGODB_URI`, `ADMIN_NAME`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` set to the production database/environment. Keep those credentials private and do not use the example `.env` values.

The local MongoDB address in `backend/.env.example` is for development only; Vercel cannot connect to your computer's `127.0.0.1`.
