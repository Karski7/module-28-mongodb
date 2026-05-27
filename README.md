# Module 28 - MongoDB and Mongoose

Repository for the Kodilla module 28 tasks.

## Included tasks

- `28.2` Company API endpoints are backed by MongoDB/Mongoose instead of arrays: `/api/departments`, `/api/employees`, `/api/products`.
- `28.3` Employee and Product use their own schemas and models. Department update/delete return the changed document.
- `28.4` Relations are normalized: Employee and Product reference Department and are returned with `populate`.
- `28.5` Festival data uses Mongoose collections: `/api/testimonials`, `/api/concerts`, `/api/seats`.
- `28.6` MongoDB Atlas is supported through the `MONGODB_URI` environment variable.

## Run locally

```bash
npm install
npm run serve
```

If `MONGODB_URI` is not set, the app starts an in-memory MongoDB database and seeds it automatically. For MongoDB Atlas, copy `.env.example` to `.env` and add the Atlas connection string:

```bash
MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/NewWaveDB
```

## Endpoints

- `GET /api/departments`
- `GET /api/employees`
- `GET /api/products`
- `GET /api/testimonials`
- `GET /api/concerts`
- `GET /api/seats`
- CRUD routes are available for each collection.
