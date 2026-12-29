# 💸 Spendwise — MERN Expense Tracker

A full-stack expense tracker built with **MongoDB, Express, React and Node.js**.
Track income and expenses, visualise spending, set a monthly budget and export your data, all in a responsive UI with dark mode.

**🔗 Live demo:** [spendwise.vercel.app](https://your-app.vercel.app) <!-- replace with your Vercel URL -->
**🔗 API:** `https://your-api.onrender.com/api` <!-- replace with your Render URL -->

---

## ✨ Features

- **Authentication**: register, login and logout with JWT. Passwords are hashed with bcrypt, and protected routes exist on both client and server.
- **Private data**: every query is scoped to the logged-in user.
- **Transactions (full CRUD)**: title, amount, type, category, date and note. Add and edit in an animated modal; deletes ask for confirmation.
- **8 categories**, each with its own icon and color: Food, Travel, Shopping, Bills, Health, Entertainment, Salary, Other.
- **Dashboard**:
  - Animated count-up cards for balance, income and expense
  - Donut chart of spending by category
  - Bar chart of income vs expense over the last 6 months
  - Latest 5 transactions
- **Transactions page**: debounced search, filters (type, category, date range), 4 sort orders, and server-side pagination.
- **Monthly budget**: the progress bar turns orange at 80% and red when exceeded, and a toast warns you when you go over.
- **CSV export** of every transaction matching the current filters.
- **Dark / light mode**: saved in `localStorage`, applied before first paint (no flash).
- **Responsive**: desktop sidebar, mobile bottom nav, and bottom-sheet modals on phones.
- **Polish**: loading skeletons, friendly empty states, toast error handling, page transitions.
- **Accessible**: labelled inputs, visible focus rings, keyboard-friendly modals (focus trap, Esc to close, focus restore), and chart data in screen-reader tables.

## 🧱 Tech Stack

| Layer    | Tech |
|----------|------|
| Frontend | React 18 (Vite), React Router 6, Context API, Axios, Tailwind CSS v4, Framer Motion, Recharts, React Hot Toast, React Icons |
| Backend  | Node.js, Express 4, Mongoose 8, express-validator, JSON Web Tokens, bcryptjs, dotenv |
| Database | MongoDB (local or MongoDB Atlas) |
| Hosting  | Vercel (client) · Render (API) · MongoDB Atlas (DB) |

## 📸 Screenshots

| Dashboard (light) | Dashboard (dark) |
|---|---|
| ![Dashboard light](docs/screenshots/dashboard-light.png) | ![Dashboard dark](docs/screenshots/dashboard-dark.png) |

| Transactions | Budget | Mobile |
|---|---|---|
| ![Transactions](docs/screenshots/transactions.png) | ![Budget](docs/screenshots/budget.png) | ![Mobile](docs/screenshots/mobile.png) |

> Add your own screenshots to `docs/screenshots/`.

## 📁 Folder Structure

```
ExpensesTracker/
├── client/                     # React (Vite) app
│   └── src/
│       ├── components/
│       │   ├── ui/             # Button, Input, Select, Card, Modal, Skeleton, EmptyState…
│       │   ├── layout/         # AppLayout, Sidebar, Navbar, BottomNav, route guards
│       │   ├── dashboard/      # StatCard, CategoryChart, MonthlyChart, BudgetProgress
│       │   └── transactions/   # TransactionItem, form modal, filters, pagination
│       ├── context/            # AuthContext, ThemeContext
│       ├── hooks/              # useCountUp, useDebounce
│       ├── pages/              # Login, Register, Dashboard, Transactions, Budget, NotFound
│       ├── services/api.js     # Axios instance + API functions
│       └── utils/              # categories, formatting, CSV export, budget helpers
└── server/                     # Express API (MVC)
    ├── config/db.js
    ├── controllers/            # auth, transaction, user
    ├── middleware/             # auth (JWT), validate, error handler
    ├── models/                 # User, Transaction
    ├── routes/
    ├── utils/generateToken.js
    └── server.js
```

## 🚀 Getting Started (local)

**Prerequisites:** Node.js 18+ and MongoDB (local install, or a free Atlas cluster).

```bash
# 1. Clone
git clone https://github.com/<your-username>/expense-tracker.git
cd expense-tracker

# 2. Backend
cd server
npm install
cp .env.example .env        # then edit MONGO_URI and JWT_SECRET
npm run dev                 # http://localhost:5000

# 3. Frontend (new terminal)
cd client
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm run dev                 # http://localhost:5173
```

> On Windows PowerShell use `copy .env.example .env` instead of `cp`.

### Environment variables

**server/.env**

| Variable | Description | Example |
|---|---|---|
| `PORT` | API port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/expense-tracker` |
| `JWT_SECRET` | Secret for signing tokens | a long random string |
| `JWT_EXPIRES_IN` | Token lifetime | `7d` |
| `CLIENT_URL` | Allowed CORS origin(s), comma separated | `http://localhost:5173` |
| `NODE_ENV` | `development` / `production` | `development` |

**client/.env**

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the API | `http://localhost:5000/api` |

## 📡 API Endpoints

All routes except register and login need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account → `{ user, token }` |
| POST | `/api/auth/login` | Log in → `{ user, token }` |
| GET | `/api/auth/me` | Current user |
| GET | `/api/transactions` | List with `search, type, category, startDate, endDate, sort, page, limit` |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/:id` | Update a transaction (owner only) |
| DELETE | `/api/transactions/:id` | Delete a transaction (owner only) |
| GET | `/api/transactions/summary` | Totals, category breakdown, last-6-months data, current month spend (MongoDB aggregation) |
| PUT | `/api/users/budget` | Set monthly budget `{ monthlyBudget }` |

`sort` accepts `newest` (default), `oldest`, `amount-high`, `amount-low`.

<details>
<summary>Example responses</summary>

`GET /api/transactions?type=expense&page=1&limit=10`
```json
{
  "transactions": [{ "_id": "…", "title": "Groceries", "amount": 3000, "type": "expense", "category": "Food", "date": "2026-12-05T00:00:00.000Z", "note": "" }],
  "page": 1,
  "pages": 1,
  "total": 1
}
```

`GET /api/transactions/summary`
```json
{
  "totalIncome": 100000,
  "totalExpense": 13499,
  "balance": 86501,
  "byCategory": [{ "category": "Travel", "total": 8000 }],
  "monthly": [{ "month": "Dec", "key": "2026-12", "income": 50000, "expense": 4500 }],
  "currentMonthExpense": 4500,
  "monthlyBudget": 4000
}
```

Errors always look like `{ "message": "…" }`, with the right HTTP status (400 / 401 / 404 / 409 / 500).
</details>

## ☁️ Deployment

### 1. Database: MongoDB Atlas
1. Create a free **M0** cluster at [cloud.mongodb.com](https://cloud.mongodb.com).
2. **Database Access** → add a user with a strong password.
3. **Network Access** → add `0.0.0.0/0`. Render uses changing IPs, so this is required on the free tier.
4. **Connect → Drivers** → copy the connection string and add a database name:
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/expense-tracker`

### 2. Backend: Render
1. Push the repo to GitHub.
2. On [render.com](https://render.com) choose **New → Web Service** and connect the repo.
3. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. **Environment:** add `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, `NODE_ENV=production`, and `CLIENT_URL`. Set `CLIENT_URL` after step 3 below.
5. Deploy, then open `https://<your-api>.onrender.com/api/health`. It should return `{"status":"ok"}`.

> The free Render tier sleeps after ~15 minutes of inactivity, so the first request can take 30–50 s.

### 3. Frontend: Vercel
1. On [vercel.com](https://vercel.com) choose **Add New → Project** and import the repo.
2. **Root Directory:** `client`. The framework preset is detected as Vite.
3. **Environment Variable:** `VITE_API_URL=https://<your-api>.onrender.com/api`
4. Deploy. `client/vercel.json` rewrites all paths to `index.html`, so refreshing on `/transactions` works.
5. Copy the Vercel URL into Render's `CLIENT_URL` and redeploy the API so CORS allows it.

## 🧠 Design Decisions

- **JWT in `localStorage` + `Authorization` header.** The client (Vercel) and API (Render) live on different domains. Cross-site cookies need `SameSite=None; Secure` and third-party-cookie support, which browsers increasingly block. The trade-off is XSS exposure, which is mitigated by React's default escaping and by never using `dangerouslySetInnerHTML`.
- **One `$facet` aggregation** builds the whole dashboard summary in a single DB round-trip.
- **Ownership checks inside the query** (`{ _id, user }`), so another user's document simply returns 404.
- **Dates stored as UTC midnight** and formatted in UTC, which avoids "off by one day" bugs across time zones.
- **Code-splitting** with `React.lazy`, so the chart library loads only on the dashboard.

## 🛣️ Possible Improvements

- Refresh tokens / httpOnly cookie auth on a shared domain
- Recurring transactions and multi-currency support
- Unit and integration tests (Jest + Supertest, React Testing Library)
- Per-category budgets

## 📄 License

MIT
