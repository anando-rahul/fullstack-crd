# Post Management Client (Frontend)

> **Note:** This project is submitted for the **Devscale Indonesia - Third Assignment**.

A frontend web application built with **TanStack Start** (React 19, Tailwind CSS v4, and TypeScript) for managing blog posts (Post Management). This application interacts directly with the backend REST API running at `http://localhost:8000`.

## Tech Stack
- **Framework**: TanStack Start & TanStack Router (File-based Routing)
- **UI Library**: React (v19)
- **Styling**: Tailwind CSS (v4) & Vanilla CSS
- **Icons**: Lucide React
- **Linter & Formatter**: Biome
- **Testing**: Vitest

## Key Features
1. **View Post List**: Displays all blog posts fetched from the backend using the Router Loader.
2. **Create a New Post**: A form to add posts with fields for Title, Content, and a checkbox to publish (Publish).
3. **Delete a Post**: Allows deleting posts with a confirmation dialog and a loading transition (opacity visual effect) while the request is being processed.
4. **Simple Alert System**: Success and error notification banners displayed at the top of the page (designed with simple, beginner-friendly local state management instead of complex toast libraries).

## Setup Instructions

### 1. Install Dependencies
Make sure you have Node.js and `pnpm` installed, then run:
```bash
pnpm install
```

### 2. Run the Backend API
This frontend application requires the backend to be running first at `http://localhost:8000`. Ensure your backend server is active before starting the frontend.

### 3. Run the Development Server
Start the frontend server in development mode (watch mode):
```bash
pnpm dev
```
By default, the frontend application will start running on `http://localhost:3000`. Open your browser and navigate to this URL.

## Other Commands (Development Tools)

### Running Unit Tests
This project is configured with Vitest for testing:
```bash
pnpm test
```

### Format & Lint Code
Use Biome to maintain code style and catch issues:
- **Linting**: `pnpm lint`
- **Formatting**: `pnpm format`
- **Full Check**: `pnpm check`

### Build for Production
To compile the application ready for production deployment:
```bash
pnpm build
```
The build output will be ready to be run with the Nitro server adapter.

---
License: ISC
