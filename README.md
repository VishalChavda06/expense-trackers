# Expense Tracker Monorepo

This repository contains three related projects that together form an expense tracking application. Each part serves a different role:

1. **backend/** – Node.js/Express REST API connected to a MySQL database.
2. **expense-trakcer-project/** – A React + Vite frontend (appears to be an admin/dashboard interface).
3. **user-panel/** – A React + Vite frontend for the end user.

---

## 📁 Project Structure

```
├── backend/                 # Express API server
│   ├── index.js             # Main server file
│   └── package.json
├── expense-trakcer-project/ # Admin/overview React app (Vite)
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md            # Generic React+Vite template
└── user-panel/              # User React app (Vite)
    ├── public/
    ├── src/
    ├── package.json
    └── README.md            # Generic React+Vite template
```

> ⚠️ Note: Two of the sub‑projects currently contain the default Vite React template README. All meaningful documentation is consolidated here.

---

## 🔧 Backend

The `backend` directory holds a simple Node.js/Express application that exposes REST endpoints for managing users, admins, categories, transactions, and budgets. It uses a MySQL database (`expence_tracker`).

### Technologies

- Node.js (CommonJS)
- Express 5
- mysql2
- cors, body-parser, multer
- nodemon (development)
- axios (if making HTTP calls)

### Key files

- `index.js` – sets up middleware, DB connection, and routes for GET/POST operations including some join queries.
- `package.json` – lists dependencies and includes a `start` script (`nodemon index.js`).

### Running the backend

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Configure MySQL and update connection info in `index.js` (currently `host: "localhost", user: "root", password: "", database: "expence_tracker"`).
3. Start the server:
   ```bash
   npm run start
   ```
4. The API listens on port **3000** by default. Example endpoints:
   - `GET /user`, `/admin`, `/category`, `/transations`
   - `GET /user_transations/:id`, `/userbudgets/:id`
   - `POST /adduser`, `/addadmin`, `/addcategory`, `/addtransaction`, `/addbudget`

---

## 🖥️ Clients

Both front‑end projects were created from the [Vite React template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react) and therefore share a similar structure. They include ESLint configuration and use React with HMR support.

### Common setup (for each client)

```bash
cd expense-trakcer-project   # or cd user-panel
npm install
npm run dev                # starts Vite development server
npm run build              # creates production build in dist/
```

The generic README inside each client explains the template details (React compiler, ESLint advice, etc.).

### expense-trakcer-project

- Located at `expense-trakcer-project/` (note the spelling).
- Likely intended for administrators or dashboard usage (see components such as `NavbarComponent.jsx`, `Sidebar.jsx` and pages like `Dashboard.jsx`, `UserList.jsx`).

### user-panel

- Located at `user-panel/`.
- Contains user-oriented pages (`Home.jsx`, `Login.jsx`, `Register.jsx`, `Transaction.jsx`, etc.) and a `UserNavbar` component.

> 💡 Both clients communicate with the backend API on port 3000 (presumably via axios or fetch), though the exact service URLs may be defined in source code.

---

## ✅ Summary of Information

This single README collects all relevant details from the three separate projects. The backend is a Node/Express API with MySQL, while the two front‑ends are React/Vite apps generated from the official template. There are no additional instructions in the sub‑project README files beyond the template boilerplate.

Feel free to extend this document with feature descriptions, deployment steps, or other notes as the application evolves.

---

© 2026 Expense Tracker Project
