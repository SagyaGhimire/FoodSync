# FoodSync backend

## Configure MongoDB

1. Copy `.env.example` to `.env`.
2. Set `MONGODB_URI` to your MongoDB Atlas connection string. Keep the real URI in `.env`; do not commit it or put it in frontend variables.
3. In Atlas, allow the backend's network to connect and ensure the database user has access to the target database.

Start the API from this directory:

```sh
npm install
npm start
```

The server connects to MongoDB before listening on port `5000` (or `PORT` if set). Check `GET /api/health` for API/database readiness. Set `FRONTEND_ORIGIN` to the frontend's origin when it differs from `http://localhost:5173`.
