# NexusOS — Login/Logout App

A production-grade React + Vite authentication app featuring JWT, Axios, json-server, React Router, and error pages.

## 🚀 Quick Start

### Install dependencies
```bash
npm install
```

### Run both servers at once (recommended)
```bash
npm run start
```
This uses `concurrently` to start both the Vite dev server and json-server simultaneously.

### Or run separately

**Terminal 1 — JSON Server (mock API on :3001):**
```bash
npm run api
```

**Terminal 2 — Vite dev server (on :5173):**
```bash
npm run dev
```

## 🔑 Demo Accounts

| Name | Email | Password | Role |
|------|-------|----------|------|
| Arjun Sharma | arjun@demo.com | password123 | Admin |
| Priya Nair | priya@demo.com | pass456 | Developer |

## 🗺️ Routes

| Path | Access | Description |
|------|--------|-------------|
| `/` | Public | Redirects to `/login` |
| `/login` | Public | Login form with demo chips |
| `/dashboard` | Protected | Stats, activity feed, JWT session panel |
| `/503` | Public | Service unavailable + retry button |
| `*` | Public | 404 not found |

## 🧪 Testing Error Pages

- **404**: Visit `http://localhost:5173/anything-random`
- **503**: Stop json-server (`Ctrl+C`), then try to log in
