import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: './prisma/dev.db' });

const prisma = new PrismaClient({ adapter })

async function main() {
    await prisma.post.createMany({
        data: [
            {
                title: "Belajar Hono untuk Backend Modern",
                slug: "belajar-hono-backend-modern",
                content: "Hono adalah framework ringan yang cocok untuk membangun API dengan performa tinggi.",
                is_published: true
            },
            {
                title: "Mengenal TanStack Query",
                slug: "mengenal-tanstack-query",
                content: "TanStack Query memudahkan pengelolaan data fetching, caching, dan sinkronisasi state.",
                is_published: true
            },
            {
                title: "Setup Prisma dengan PostgreSQL",
                slug: "setup-prisma-postgresql",
                content: "Panduan lengkap untuk menghubungkan Prisma dengan database PostgreSQL.",
                is_published: false
            },
            {
                title: "Cara Membuat REST API dengan Hono",
                slug: "cara-membuat-rest-api-hono",
                content: "Langkah-langkah membuat REST API menggunakan Hono dari nol.",
                is_published: true
            },
            {
                title: "Optimasi Query di Prisma",
                slug: "optimasi-query-prisma",
                content: "Tips dan trik untuk meningkatkan performa query di Prisma.",
                is_published: false
            },
            {
                title: "Fullstack JavaScript Roadmap 2026",
                slug: "fullstack-javascript-roadmap-2026",
                content: "Roadmap belajar fullstack JavaScript dari beginner hingga advanced.",
                is_published: true
            }
        ]
    })

    console.log("Dummy Data Created Successfully")
}

main()
    .catch((e) => {
        console.error(e)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })