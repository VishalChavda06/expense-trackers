# Expense Tracker Monorepo

A comprehensive, full-stack expense tracking application consisting of three interconnected projects. This system enables users to track their expenses, manage budgets, categorize transactions, and provides administrative oversight through separate admin and user dashboards.

## 🎯 Project Overview

This monorepo contains a complete expense tracking system with:

- **Backend API** – RESTful API server built with Node.js and Express
- **Admin Dashboard** – Administrative interface for managing users, categories, and transactions
- **User Panel** – End-user interface for personal expense tracking and budget management

**Current Status**: Development Phase | **Database**: MySQL (expence_tracker) | **Architecture**: Monorepo

---

## 📁 Detailed Project Structure

```
expense-tracker/
├── README.md                        # Main project documentation
│
├── backend/                         # REST API Server
│   ├── index.js                     # Express server with all routes
│   ├── package.json                 # Node.js dependencies & scripts
│   └── node_modules/                # Installed packages
│
├── expense-trakcer-project/         # Admin Dashboard (React + Vite)
│   ├── eslint.config.js             # ESLint configuration for code quality
│   ├── vite.config.js               # Vite bundler configuration
│   ├── package.json                 # Dependencies & npm scripts
│   ├── index.html                   # HTML entry point
│   ├── public/                      # Static public assets
│   ├── README.md                    # Sub-project documentation
│   └── src/
│       ├── main.jsx                 # React app bootstrap file
│       ├── App.jsx                  # Root component with routing
│       ├── App.css                  # Global application styles
│       ├── index.css                # Base styles and CSS reset
│       ├── assets/                  # Images, icons, media files
│       ├── components/              # Reusable React components
│       │   ├── NavbarComponent.jsx  # Top navigation bar for admin
│       │   └── Sidebar.jsx          # Left sidebar navigation menu
│       └── Pages/                   # Page components (full pages)
│           ├── Dashboard.jsx        # Main admin dashboard overview
│           ├── AddCategory.jsx      # Expense category management
│           ├── UserList.jsx         # User account management
│           ├── ViewTable.jsx        # Transaction viewing table
│           └── LoginPage.jsx        # Admin authentication
│
└── user-panel/                      # User Portal (React + Vite)
    ├── eslint.config.js             # ESLint configuration
    ├── vite.config.js               # Vite configuration
    ├── package.json                 # Dependencies & npm scripts
    ├── index.html                   # HTML entry point
    ├── public/                      # Static assets
    ├── README.md                    # Sub-project documentation
    └── src/
        ├── main.jsx                 # React bootstrap
        ├── App.jsx                  # Root component with routing
        ├── App.css                  # Application styles
        ├── index.css                # Base styles
        ├── assets/                  # Images and media files
        ├── components/              # Reusable components
        │   └── UserNavbar.jsx       # Top navigation for users
        └── pages/                   # Page components
            ├── Home.jsx             # User dashboard/home
            ├── Login.jsx            # User login page
            ├── Register.jsx         # User registration
            ├── Transaction.jsx      # Transaction management
            ├── Budgets.jsx          # Budget tracking
            ├── About.jsx            # About page
            └── Contact.jsx          # Contact/support page
```

---

## 🔧 Backend Service - Node.js/Express API

### Overview
The backend is a Node.js/Express server that provides a RESTful API for the entire application. It manages all database operations, business logic, and serves data to both admin dashboard and user panel through HTTP endpoints.

### Technologies & Stack
- **Runtime**: Node.js (CommonJS modules)
- **Framework**: Express 5.x
- **Database**: MySQL 2 (mysql2)
- **Middleware**: 
  - CORS (cross-origin requests)
  - Body-parser (JSON request parsing)
  - Multer (file upload handling)
- **Dev Tools**: Nodemon (auto-restart on file changes)
- **Utilities**: Axios (optional, for external API calls)

### Key Capabilities
- User account management (CRUD operations)
- Admin account management
- Expense category system
- Transaction recording and tracking
- Budget creation and monitoring
- Complex database JOIN queries for relationships
- RESTful endpoint architecture
- MySQL connection pooling

### Database Configuration
```
Host: localhost
User: root (MySQL default)
Password: (empty - use strong password in production)
Database: expence_tracker
Port: 3306
```

⚠️ **IMPORTANT**: Update credentials in `backend/index.js` before production deployment

### Complete API Endpoint Reference

#### 👥 User Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/user` | Retrieve all users in system |
| GET | `/user/:id` | Retrieve specific user by ID |
| POST | `/adduser` | Create new user account |
| GET | `/user_transations/:id` | Get all transactions for a user |
| GET | `/userbudgets/:id` | Get all budgets for a user |

#### 🛡️ Admin Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin` | Retrieve all admin accounts |
| POST | `/addadmin` | Create new admin account |

#### 📂 Category Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/category` | Retrieve all expense categories |
| POST | `/addcategory` | Create new expense category |

#### 💳 Transaction Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/transations` | Retrieve all transactions (Note: typo in endpoint) |
| POST | `/addtransaction` | Record new expense transaction |

#### 💰 Budget Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/budgets` | Retrieve all budgets |
| POST | `/addbudget` | Create new budget entry |

### Main File: `index.js` Breakdown

The `index.js` file (typically 300+ lines) contains:

**1. Module Imports**
```javascript
- express framework
- mysql2 database connection
- cors middleware
- body-parser for JSON
- multer for uploads
- other utilities
```

**2. Database Connection Setup**
```javascript
- MySQL connection pool or single connection
- Connection error handling
- Connection health checks
```

**3. Middleware Configuration**
```javascript
- CORS enabled for frontend requests
- Body-parser for JSON and URL-encoded
- Multer for file uploads
- Error handling middleware
```

**4. Route Definitions (GET Methods)**
- /user – Fetch all users
- /admin – Fetch all admins
- /category – Fetch all categories
- /transations – Fetch all transactions
- /user_transations/:id – Get user's transactions
- /userbudgets/:id – Get user's budgets
- /budgets – Fetch all budgets

**5. Route Definitions (POST Methods)**
- /adduser – Insert new user record
- /addadmin – Insert new admin
- /addcategory – Insert new category
- /addtransaction – Record new transaction
- /addbudget – Create new budget

**6. Server Initialization**
```javascript
app.listen(3000, () => {
  console.log("Backend server running on port 3000");
});
```

### Backend Setup & Running

**Step 1: Install Dependencies**
```bash
cd backend
npm install
```

**Step 2: Configure Database**
- Ensure MySQL server is running
- Create database: `CREATE DATABASE expence_tracker;`
- Update connection info in `index.js` if not using defaults

**Step 3: Start Development Server**
```bash
npm run start
```
- Server runs on `http://localhost:3000`
- Nodemon watches for changes and auto-restarts

**Step 4: Verify Backend is Working**
```bash
# Test with curl
curl http://localhost:3000/user

# Or use Postman/Insomnia for testing
```

### Example API Requests

**Get all users:**
```bash
curl -X GET http://localhost:3000/user
```

**Add new user:**
```bash
curl -X POST http://localhost:3000/adduser \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","phone":"1234567890"}'
```

**Get user transactions:**
```bash
curl -X GET http://localhost:3000/user_transations/1
```

---

## 🖥️ Frontend Applications Overview

Both frontend projects share similar Vite + React setup with HMR (Hot Module Replacement) for instant updates during development.

### Shared Technologies
- **React 18** – Modern UI framework
- **Vite 4.x** – Ultra-fast build tool
- **JavaScript/JSX** – Component logic
- **CSS** – Component styling
- **ESLint** – Code quality
- **Fetch API or Axios** – Backend communication

### Common Development Scripts
```bash
npm install              # Install all dependencies
npm run dev              # Start dev server with HMR
npm run build            # Create optimized production build
npm run lint             # Check code for issues
```

### Frontend Architecture
- React Router for page navigation
- Modular component structure
- CSS modules for styling
- Environment variables for configuration
- Responsive design for all screen sizes

---

## 📊 expense-trakcer-project - Admin Dashboard

### Purpose
Management and administration interface for the expense tracking system. Admins can oversee users, manage categories, monitor transactions, and access system analytics.

### Key Pages & Components

#### Pages
| Page | Purpose | Features |
|------|---------|----------|
| **Dashboard.jsx** | System overview | Stats, metrics, quick links, summaries |
| **UserList.jsx** | User management | View all users, edit, delete, activity logs |
| **AddCategory.jsx** | Category admin | Create categories, manage, organize |
| **ViewTable.jsx** | Transaction view | View all transactions, filter, search, sort |
| **LoginPage.jsx** | Admin login | Authentication, session management |

#### Components
| Component | Purpose |
|-----------|---------|
| **NavbarComponent.jsx** | Top navigation bar with menu, profile, logout |
| **Sidebar.jsx** | Left sidebar with navigation links, collapsible menu |

### File Descriptions

**App.jsx** (Root Component)
- Main application entry point
- React Router setup for page routing
- Layout structure (navbar + sidebar + content area)
- Global state management if applicable
- User authentication flow

**App.css** (Global Styles)
- Application-wide styles
- Layout grid/flexbox definitions
- Color scheme and theme
- Typography settings
- Responsive breakpoints

**main.jsx** (Bootstrap File)
- React DOM rendering
- Application bootstrap
- Mount React to #root element
- StrictMode for development warnings

**index.css** (Base Styles)
- CSS reset and normalization
- Base element styling
- Font definitions and weights
- Utility classes
- Animations and transitions

### Admin Dashboard Setup

```bash
cd expense-trakcer-project
npm install
npm run dev              # Runs on http://localhost:5173
npm run build            # Production build to dist/
```

### Admin Dashboard Features
- ✅ Admin authentication
- ✅ User management interface
- ✅ Category administration
- ✅ Transaction monitoring
- ✅ System statistics
- ✅ User activity tracking
- ✅ Responsive admin UI

---

## 👤 user-panel - User Portal

### Purpose
End-user facing application for personal finance management. Users can track expenses, manage budgets, view transaction history, and access account settings.

### Key Pages

| Page | Purpose |
|------|---------|
| **Home.jsx** | Dashboard with financial overview |
| **Login.jsx** | User authentication |
| **Register.jsx** | New user account creation |
| **Transaction.jsx** | Record and view transactions |
| **Budgets.jsx** | Set and track budgets |
| **About.jsx** | Application information |
| **Contact.jsx** | Support and feedback |

### Page Details

**Home.jsx (User Dashboard)**
- Personal financial overview
- Total spending summary
- Recent transaction list
- Budget status display
- Quick action buttons
- Welcome message

**Login.jsx (Authentication)**
- Email/username input
- Password field
- "Remember me" option
- "Forgot password" link
- "Create account" link
- Login error messages

**Register.jsx (Account Creation)**
- Full name field
- Email address field
- Password field
- Confirm password field
- Phone number (optional)
- Terms & conditions checkbox
- Email verification (if implemented)

**Transaction.jsx (Expense Tracking)**
- Add transaction form:
  - Amount input
  - Category dropdown
  - Date picker
  - Description field
  - Receipt upload (optional)
- Transaction history view:
  - List or table format
  - Filter by date range
  - Filter by category
  - Search functionality
  - Edit transaction option
  - Delete transaction option
  - Sort options

**Budgets.jsx (Budget Management)**
- Set monthly budgets
- Set yearly budgets
- Category-based budgets
- Current vs budget visualization
- Progress bars and charts
- Budget alerts when exceeded
- Budget history
- Edit and delete budgets

**About.jsx**
- Application description
- Key features list
- How-to guide
- Version info
- Team information

**Contact.jsx**
- Contact form
- Support email
- FAQ section
- Support hours
- Social media links

### User Portal Components

**UserNavbar.jsx**
- Top navigation header
- User profile picture
- User name display
- Profile dropdown menu
- Settings link
- Logout button
- Notification indicators
- Mobile hamburger menu

### User Portal File Structure

**App.jsx** – Root with routing and layout
**App.css** – Global user portal styles
**main.jsx** – React bootstrap file
**index.css** – Base styles and utilities

### User Portal Setup

```bash
cd user-panel
npm install
npm run dev              # Runs on http://localhost:5174
npm run build            # Production build to dist/
```

### User Portal Features
- ✅ User registration and login
- ✅ Personal expense tracking
- ✅ Transaction history
- ✅ Budget creation and monitoring
- ✅ Account profile management
- ✅ Responsive mobile design
- ✅ Transaction filtering and search

---

## 🚀 Complete Project Setup Guide

### Prerequisites Required
- **Node.js** v14 or higher (https://nodejs.org/)
- **npm** (included with Node.js)
- **MySQL Server** (https://www.mysql.com/)
- **Code Editor** (VS Code recommended)
- **Git** (optional, for version control)

### Installation Steps

**1. Database Setup**
```bash
# Open MySQL
mysql -u root -p

# Create database
CREATE DATABASE expence_tracker;
EXIT;
```

**2. Backend Setup** (Terminal 1)
```bash
cd c:\karon\Expense-tracker\backend
npm install
npm run start
# Expected output: Server running on port 3000
```

**3. Admin Dashboard Setup** (Terminal 2)
```bash
cd c:\karon\Expense-tracker\expense-trakcer-project
npm install
npm run dev
# Expected output: Local: http://localhost:5173
```

**4. User Portal Setup** (Terminal 3)
```bash
cd c:\karon\Expense-tracker\user-panel
npm install
npm run dev
# Expected output: Local: http://localhost:5174
```

### Verification Checklist
- [ ] MySQL database created
- [ ] Backend running at http://localhost:3000
- [ ] Admin dashboard at http://localhost:5173
- [ ] User panel at http://localhost:5174
- [ ] No CORS errors in browser console
- [ ] Can fetch data from API

---

## 🏗️ System Architecture

```
┌─────────────────┐         ┌──────────────────┐
│  Admin Portal   │         │   User Portal    │
│  (React/Vite)  │         │  (React/Vite)   │
│   :5173         │         │    :5174         │
└────────┬────────┘         └────────┬─────────┘
         │                           │
         └─────────────┬─────────────┘
                       │ HTTP/API Calls
                       │
              ┌────────▼─────────┐
              │  Express Server  │
              │   Backend API    │
              │     :3000        │
              └────────┬─────────┘
                       │ SQL Queries
                       │
              ┌────────▼─────────┐
              │   MySQL Database │
              │ expence_tracker  │
              └──────────────────┘
```

---

## 💾 Database Schema

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `users` | User accounts | id, name, email, phone, password |
| `admins` | Admin accounts | id, username, email, password |
| `categories` | Expense types | id, name, description, icon |
| `transactions` | Expense records | id, user_id, category_id, amount, date |
| `budgets` | Budget entries | id, user_id, category_id, limit, month |

> For exact schema details, run: `DESCRIBE table_name;` in MySQL

---

## 🔐 Security Best Practices

### Current State (Development)
- Basic authentication
- No encryption
- No token-based auth
- Plain text passwords

### Recommended Improvements
- [ ] JWT authentication tokens
- [ ] Password hashing with bcrypt
- [ ] HTTPS/SSL encryption
- [ ] Input validation and sanitization
- [ ] SQL injection prevention (prepared statements)
- [ ] CORS whitelist specific origins
- [ ] Rate limiting on endpoints
- [ ] Environment variables for secrets
- [ ] Two-factor authentication (2FA)
- [ ] Regular security audits

### Implementation Priority
1. **High**: JWT tokens, password hashing, input validation
2. **Medium**: HTTPS, CORS whitelist, environment variables
3. **Low**: 2FA, advanced analytics, API versioning

---

## 🐛 Troubleshooting Guide

### Backend Issues

**Problem**: `Cannot find module 'express'`
- **Solution**: Run `npm install` in the backend directory

**Problem**: Port 3000 already in use
- **Solution**: 
  ```bash
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  ```

**Problem**: MySQL connection refused
- **Solution**: 
  - Check MySQL is running
  - Verify credentials in `index.js`
  - Ensure database exists

**Problem**: CORS errors in console
- **Solution**: Check CORS middleware is enabled in `index.js`

### Frontend Issues

**Problem**: Blank page loads
- **Solution**: Check browser console for errors, verify backend is running

**Problem**: "Cannot GET /some-path"
- **Solution**: Check React Router configuration in App.jsx

**Problem**: API calls failing with 404
- **Solution**: Verify backend routes and endpoint URLs in components

### Port Issues
```bash
# Kill process on specific port
netstat -ano | findstr :3000      # Find process
taskkill /PID 12345 /F            # Kill process
```

---

## 📦 Production Deployment

### Backend Deployment
1. Move to production server
2. Set environment variables for database
3. Use PM2 for process management
4. Set up reverse proxy (nginx/Apache)
5. Configure HTTPS/SSL certificate
6. Set up automated backups
7. Monitor application performance

### Frontend Deployment
1. Build production: `npm run build`
2. Upload `dist/` folder to hosting
3. Configure CDN for caching
4. Set up custom domain
5. Enable auto-deployment via CI/CD
6. Configure cache headers

### Hosting Options
- **Backend**: AWS EC2, DigitalOcean, Heroku, Railway
- **Frontend**: Vercel, Netlify, AWS S3 + CloudFront
- **Database**: AWS RDS, MongoDB Atlas, Managed MySQL

---

## 📚 Project Features Summary

### Implemented ✅
- User registration & login
- Admin dashboard
- Expense categories
- Transaction tracking
- Budget management
- User management interface
- Responsive UI design
- RESTful API

### Planned Features 🔄
- [ ] Analytics dashboard with charts
- [ ] Email notifications
- [ ] Data export (CSV/PDF)
- [ ] Recurring transactions
- [ ] Mobile app version
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Advanced filtering and search
- [ ] Dark mode theme
- [ ] Multi-language support
- [ ] CSV import functionality

---

## 📞 Support & Resources

- **Documentation**: This README file
- **Code Examples**: Check individual component files
- **API Testing**: Use Postman or Insomnia
- **Database Debugging**: Use MySQL Workbench
- **Frontend Debugging**: Browser DevTools (F12)

---

## 🤝 Contributing

- Follow ESLint rules
- Write clean, modular code
- Add comments for complex logic
- Test changes before committing
- Update README with new features

---

## 📄 Project Info

- **Repository**: c:\karon\Expense-tracker
- **Created**: 2026
- **Status**: Development Phase
- **Last Updated**: March 3, 2026
- **License**: © 2026 Expense Tracker Project

---

## 📋 Quick Reference

### Available Commands
```bash
# Backend
cd backend && npm install && npm run start

# Admin Dashboard
cd expense-trakcer-project && npm install && npm run dev

# User Portal
cd user-panel && npm install && npm run dev
```

### Important URLs
- Backend API: http://localhost:3000
- Admin Dashboard: http://localhost:5173
- User Portal: http://localhost:5174
- MySQL: localhost:3306

### Database
- Name: expence_tracker
- User: root
- Default Password: (empty)

---

For more detailed information about specific components, check the individual files mentioned in the project structure section.
