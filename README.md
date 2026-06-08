# Fullstack Blog Application (Post Management)

> **Note:** This project is submitted for the **Devscale Indonesia - Third Assignment**.

A modern full-stack web application for blog post management, featuring a lightweight backend API built with Hono and a fast frontend client built with TanStack Start (React 19) and Tailwind CSS v4.

---

## 🛠️ Tech Stack

### Backend (`be`)
- **Framework**: [Hono](https://hono.dev/) (running on Node.js server)
- **Database ORM**: [Prisma](https://www.prisma.io/) (v7)
- **Database**: SQLite (via `better-sqlite3` driver adapter)
- **Validation**: [Zod](https://zod.dev/) & `@hono/zod-validator`
- **Language**: TypeScript

### Frontend (`fe`)
- **Framework**: [TanStack Start](https://tanstack.com/router/v1/docs/start/overview) & TanStack Router (File-based Routing)
- **UI Library**: React 19
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & CSS
- **Icons**: [Lucide React](https://lucide.dev/)
- **Linter & Formatter**: [Biome](https://biomejs.dev/)
- **Testing**: [Vitest](https://vitest.dev/)
- **Language**: TypeScript

---

## 🚀 Setup & Installation

Follow these steps to run the application locally.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/) installed.

### 1. Run the Backend API (`be`)
1. Navigate to the backend directory:
   ```bash
   cd be
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Set up the database (generate Prisma client and apply migrations):
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```
4. (Optional) Seed the database with sample posts:
   ```bash
   pnpm run prisma:seed
   ```
5. Start the backend development server:
   ```bash
   pnpm run dev
   ```
   The backend API will run on `http://localhost:8000`.

### 2. Run the Frontend Client (`fe`)
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd fe
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start the frontend development server:
   ```bash
   pnpm run dev
   ```
   The frontend application will run on `http://localhost:3000`. Open your browser and navigate to this address.

---

## 📁 Project Structure

```text
fullstack-crd/
├── be/                 # Backend Hono API
│   ├── prisma/         # Prisma schemas and migrations
│   └── src/            # Backend source code (routers, schemas)
├── fe/                 # Frontend TanStack Start Web App
│   ├── public/         # Static assets
│   └── src/            # Frontend source code (routes, components)
└── README.md           # This file
```

---

## 📄 License
ISC
