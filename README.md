# Woodpecker Net

A modern **WiFi Provider Management System** built with **Next.js, TypeScript, React, and Tailwind CSS**.

Woodpecker Net is designed to manage internet service customers, billing, complaints, and technical manpower through separate **User** and **Admin** panels.

> **Project Status:** Frontend completed. Backend/API integration is planned for the next phase.

---

##  Features

###  User Panel

-  Dashboard with connection overview
-  User profile management
-  Edit profile information
-  Profile picture upload and preview
-  NID document upload
-  Internet connection details
-  Billing information
-  Payment form
-  Payment history
-  Complaint submission
-  Complaint history
-  Notices
-  Document management
-  Quick actions and recent activity

###  Admin Panel

-  Admin dashboard
-  User management
-  Add new users
-  Search users
-  View user details
-  Billing overview
-  Payment collection statistics
-  Paid / Unpaid user tracking
-  Complaint management
-  Search complaints
-  Assign complaints to manpower
-  Manpower management
-  Add manpower members
-  Maximum active complaint limit per manpower member
-  Safe manpower deletion
-  Complaint/manpower state synchronization
-  LocalStorage persistence

---

##  UI & UX

-  Responsive design
-  Desktop and mobile layouts
-  Dashboard charts
-  Responsive data tables
-  Search functionality
-  Confirmation dialogs
-  Toast notifications
-  Loading states
-  Error handling
-  Accessibility-focused interactions
-  Keyboard-friendly navigation


---

##  Tech Stack

### Frontend

- **Next.js 16**
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **shadcn/ui**
- **Lucide React**
- **React Hook Form**
- **Zod**
- **TanStack React Query**
- **Recharts**

### Development Tools

- Git
- GitHub
- VS Code
- ESLint
- npm

---

## Project Structure
```
woodpecker_net/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── dashboard/
│   │   │   ├── users/
│   │   │   ├── billing/
│   │   │   ├── complaints/
│   │   │   ├── manpower/
│   │   │   ├── error.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (user)/
│   │   │   ├── dashboard/
│   │   │   ├── profile/
│   │   │   ├── billing/
│   │   │   ├── complaints/
│   │   │   ├── connection/
│   │   │   ├── documents/
│   │   │   └── notices/
│   │   │
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── admin/
│   │   ├── billing/
│   │   ├── complaints/
│   │   ├── connection/
│   │   ├── dashboard/
│   │   ├── documents/
│   │   ├── layout/
│   │   ├── notices/
│   │   ├── profile/
│   │   ├── ui/
│   │   ├── search-form.tsx
│   │   └── version-switcher.tsx
│   │
│   ├── data/
│   │   └── ...
│   │
│   ├── lib/
│   │   ├── constants/
│   │   ├── utils/
│   │   └── validations/
│   │
│   └── types/
│       └── ...
│
├── public/
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/istiak811/woodpecker_net.git
```

### 2. Navigate to the project

```bash
cd woodpecker_net
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

```
http://localhost:3000
```

---

##  Available Scripts

### Development

```bash
npm run dev
```

Runs the development server.

### Production Build

```bash
npm run build
```

Creates a production build.

### Start Production Server

```bash
npm run start
```

Starts the production server.

### Lint

```bash
npm run lint
```

Runs ESLint to check the codebase.

---

## 🧪 Current Data Architecture

The current version is **frontend-only**.

Mock data is used for:

- Users
- Billing
- Complaints
- Manpower
- Dashboard statistics
- Charts

Admin data is shared across relevant pages using a React context provider and persisted using **browser localStorage**.

### ========================================================================== ###


> NB: Since there is currently no backend/database, localStorage is only intended for frontend development and demonstration.


### ========================================================================== ###
---

## Planned Backend Integration

Future development will introduce a backend/API layer for:

-  Authentication & authorization
-  User accounts
-  Customer profiles
-  Payment processing
-  Payment history
-  Complaint management
-  Manpower management
-  Document storage
-  Notices
-  Database persistence
-  REST API integration

The existing frontend structure is designed to make this transition easier.

---

##  Project Goals

Woodpecker Net aims to provide a centralized platform for small and medium-sized WiFi/ISP providers to manage:

```text
Customers
    ↓
Connections
    ↓
Billing & Payments
    ↓
Complaints
    ↓
Technical Manpower
```

The goal is to reduce manual management and provide a cleaner experience for both customers and service administrators.

---

##  Responsive Design

The application is designed for:

-  Mobile
-  Tablet
-  Laptop
-  Desktop

Tables use responsive horizontal scrolling where necessary, while navigation switches to a mobile-friendly sidebar.

---

##  Accessibility

Accessibility has been considered throughout the admin interface, including:

- Accessible form labels
- Keyboard navigation
- Visible focus states
- Keyboard-friendly dialogs
- Semantic interactive elements
- Screen-reader-friendly labels

---

##  Security Note

This project currently runs without a production backend or authentication system.

Do **not** use real customer information, payment credentials, NID documents, or other sensitive data with the current development version.

---

##  Project Status

### Frontend

- [x] User dashboard
- [x] User profile
- [x] Document management UI
- [x] Billing UI
- [x] Payment UI
- [x] Complaint UI
- [x] Connection details
- [x] Notices
- [x] Admin dashboard
- [x] User management
- [x] Admin billing
- [x] Admin complaints
- [x] Manpower management
- [x] Shared admin state
- [x] LocalStorage persistence
- [x] Responsive design
- [x] Accessibility improvements
- [x] Loading/error state
- [x] Admin QA testing

### Backend

- [ ] Authentication
- [ ] Database
- [ ] REST API
- [ ] User API
- [ ] Billing API
- [ ] Payment integration
- [ ] Complaint API
- [ ] Manpower API
- [ ] File/document storage

---

##  Developer

**Istiak Hossen Shihab**

- GitHub: https://github.com/istiak811
- LinkedIn: https://linkedin.com/in/istiak-hossen-shihab

---

##  License

This project is currently intended for **educational and portfolio purposes**.

---

# If you find this project interesting, consider giving the repository a star.
