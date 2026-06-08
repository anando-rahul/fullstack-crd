# Blog API (Backend)

> **Note:** This project is submitted for the **Devscale Indonesia - Assignment 3**.

A simple and fast REST API for a blog application built with [Hono](https://hono.dev/), [Prisma ORM](https://www.prisma.io/) (using `@prisma/adapter-better-sqlite3`), [Zod](https://zod.dev/), and SQLite.

This project implements blog post management with structured validation and error handling.

## Tech Stack
- **Framework**: Hono (running on Node.js server)
- **Validation**: Zod & @hono/zod-validator
- **Database ORM**: Prisma (v7)
- **Database**: SQLite (via `better-sqlite3` driver adapter)
- **Language**: TypeScript

## Setup Instructions

### 1. Install Dependencies
Make sure you have Node.js and `pnpm` installed, then run:
```bash
pnpm install
```

### 2. Setup the Database
Generate the Prisma Client and run/apply the migrations:
```bash
npx prisma generate
npx prisma migrate dev
```

*(Optional)* Seed the database with dummy blog posts:
```bash
pnpm run prisma:seed
```

### 3. Run the Development Server
Start the server in watch/development mode:
```bash
pnpm run dev
```
The server will start running on `http://localhost:8000`.

---

## API Endpoints

### 1. Get All Posts
- **Method:** `GET /posts`
- **Description:** Retrieve a list of all posts.
- **Success Response:**
  - **Status:** `200 OK`
  - **Body (JSON):**
    ```json
    {
      "posts": [
        {
          "id": 1,
          "title": "Belajar Hono untuk Backend Modern",
          "slug": "belajar-hono-backend-modern",
          "content": "Hono adalah framework ringan...",
          "is_published": true
        }
      ]
    }
    ```

### 2. Create a Post
- **Method:** `POST /posts`
- **Description:** Create a new blog post. The `slug` is automatically generated from the lowercase `title` with spaces replaced by hyphens.
- **Request Body (JSON):**
  ```json
  {
    "title": "My New Post Title",
    "content": "Here is the content of my new post.",
    "is_published": true
  }
  ```
- **Success Response:**
  - **Status:** `201 Created`
  - **Body (JSON):**
    ```json
    {
      "message": "Post created successfully",
      "data": {
        "id": 7,
        "title": "My New Post Title",
        "slug": "my-new-post-title",
        "content": "Here is the content of my new post.",
        "is_published": true
      }
    }
    ```
- **Error Responses:**
  - **Status:** `400 Bad Request` (Validation errors, e.g., missing title or content)
  - **Status:** `409 Conflict` (A post with a similar title/slug already exists)

### 3. Delete a Post
- **Method:** `DELETE /posts/:id`
- **Description:** Delete a post by its ID.
- **Success Response:**
  - **Status:** `200 OK`
  - **Body (JSON):**
    ```json
    {
      "message": "Post deleted successfully",
      "data": {
        "id": 1,
        "title": "Belajar Hono untuk Backend Modern",
        "slug": "belajar-hono-backend-modern",
        "content": "Hono adalah framework ringan...",
        "is_published": true
      }
    }
    ```
- **Error Responses:**
  - **Status:** `400 Bad Request` (Invalid post ID format)
  - **Status:** `404 Not Found` (Post with specified ID does not exist)

## License
ISC
