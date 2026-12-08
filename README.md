# MERN E-Commerce Starter

A starter repository for a MERN (MongoDB, Express, React, Node.js) shopping application.
This package includes a working Express API and a small React UI scaffold.

## Requirements
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Backend
```bash
cd server
npm install
cp .env.example .env
npm run dev
```
Set `MONGO_URI` in `server/.env`.

## Frontend
```bash
cd client
npm install
npm run dev
```
The frontend runs on Vite's local development URL.

## API
- `GET /api/products` — list products
- `POST /api/products` — add a product (demo endpoint; add authentication before production)

## Security note
This is an educational starter, not a production-ready store. Add authentication, authorization,
input validation, payment-provider integration, rate limiting, and secure secrets management before deployment.
