# Mongoose Operations MERN CRUD Example

This project shows a simple MERN stack app with insert, update, delete, and fetch operations using Mongoose.

## How it works
- `backend` hosts an Express API using Mongoose to connect to MongoDB.
- `client` is a React app that calls the backend API.
- MongoDB Compass will show live changes if you connect to the same database URI.

## Setup
1. Install backend dependencies:
   ```powershell
   cd d:\Mongoose-Operations\backend
   npm install
   ```
2. Install client dependencies:
   ```powershell
   cd d:\Mongoose-Operations\client
   npm install
   ```
3. Create `.env` in `backend` from `.env.example` and set your MongoDB URI.
4. Start the backend:
   ```powershell
   cd d:\Mongoose-Operations\backend
   npm run dev
   ```
5. Start the client:
   ```powershell
   cd d:\Mongoose-Operations\client
   npm run dev
   ```

## MongoDB Compass
Use the same connection string from `backend/.env.example`.
The example uses:
```text
mongodb://127.0.0.1:27017/mern_crud
```
Compass will update automatically whenever records are inserted, updated, or deleted.
