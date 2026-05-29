# Dashboard Test UI

Next.js 16 dashboard application with user authentication, stats overview, and responsive sidebar navigation.

## Features

- User registration and login (JWT authentication)
- Dashboard with stats cards (users, sales, revenue, growth)
- Revenue analytics chart
- Recent activity feed
- User profile and settings pages
- Dark theme with glassmorphism design
- Responsive sidebar navigation

## Tech Stack

- Next.js 16, React 19, TypeScript
- Prisma (SQLite), bcrypt, JWT
- Tailwind CSS 4, Lucide React

## Project Structure

```
dashboard-test-u/
├── app/
│   ├── page.tsx              # Redirects to /login
│   ├── login/page.tsx        # Login form
│   ├── register/page.tsx     # Registration form
│   └── dashboard/
│       ├── page.tsx          # Dashboard overview
│       ├── settings/         # Settings page
│       └── profile/          # Profile page
├── components/
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── Navbar.tsx            # Top navigation
│   └── DashboardLayout.tsx   # Layout wrapper
├── lib/prisma.ts             # Prisma client
├── prisma/schema.prisma      # User model (SQLite)
└── package.json
```

## Setup

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

## Notes

- Uses SQLite — no external database required
- Mock data for dashboard stats (ready for backend integration)
