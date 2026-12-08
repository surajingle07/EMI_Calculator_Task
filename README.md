# Loan EMI Calculator

A React Loan EMI Calculator with an Express + MongoDB backend and automatic Chrome `localStorage` fallback. Works both as a standalone React app (CodeSandbox/browser-only) and as a full-stack REST API application.

## Key Highlights
- **Inputs & Outputs:** Calculates **Monthly EMI**, **Total Interest**, and **Total Payment** from Loan Amount (₹), Annual Interest Rate (%), and Tenure (years).
- **Validation & Edge Cases:** Client- and server-side validation for finite numbers within range:
  - Loan Amount: `1` to `1,000,000,000`
  - Interest Rate: `0%` to `100%` (handles `0%` interest separately to prevent division by zero)
  - Tenure: `> 0` up to `30` years
- **Dual Persistence Mode:**
  - **Server mode:** Uses Express + MongoDB when the backend is running.
  - **Chrome fallback:** Automatically calculates in the browser and persists up to 20 recent calculations in Chrome `localStorage` (`loanwise_emi_history_v1`) if the backend is offline.
- **Calculation History:** View saved calculations with storage status indicator and delete individual entries.

## Tech Stack
- **Frontend:** React 18, Vite 6, Axios
- **Backend:** Node.js, Express, Mongoose (MongoDB)
- **Testing:** Jest

## Quick Start

### 1. Frontend Only (Chrome `localStorage`, no database required)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in Chrome.

### 2. Full Stack (Express + MongoDB)
1. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` (default: `mongodb://127.0.0.1:27017/loan_emi_calculator`).
2. Copy `frontend/.env.example` to `frontend/.env`.
3. Start the backend (`http://localhost:5000`):
   ```bash
   cd backend
   npm install
   npm run dev
   ```
4. Start the frontend (`http://localhost:5173`):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/emi/calculate` | Validate inputs, calculate EMI, and save record |
| `GET` | `/api/emi/history` | Fetch latest 20 calculations |
| `DELETE` | `/api/emi/history/:id` | Delete a saved calculation |

## Tests & Build
```bash
# Run backend unit tests (Jest)
cd backend && npm test

# Build frontend for production
cd frontend && npm run build
```

## Project Structure
- `frontend/src/components/` — `EMIForm.jsx`, `ResultCard.jsx`, `History.jsx`
- `frontend/src/services/api.js` — API client with automatic `localStorage` fallback
- `frontend/src/utils/emi.js` — Browser EMI calculation, INR formatting, and `localStorage` helpers
- `backend/src/` — Express app, routes, controller validation, Mongoose model, and EMI utility
- `backend/tests/emi.test.js` — Unit tests for EMI calculation and input validation
