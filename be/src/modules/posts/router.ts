import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { prisma } from "../../utils/prisma.js";
import { CreatePostSchema } from "./schema.js";

export const postRouter = new Hono()
    .get("/", async (c) => {
        try {
            const posts = await prisma.post.findMany();
            return c.json({ posts }, 200);
        } catch (error) {
            return c.json({ message: "Failed to fetch posts" }, 500);
        }
    })
    .post("/", zValidator("json", CreatePostSchema), async (c) => {
        try {
            const body = c.req.valid("json");
            const slug = body.title.toLowerCase().replace(/\s+/g, "-");

            const existingPost = await prisma.post.findUnique({
                where: { slug },
            });

            if (existingPost) {
                return c.json({ message: "A post with a similar title already exists" }, 409);
            }

            const newPost = await prisma.post.create({
                data: {
                    title: body.title,
                    slug,
                    content: body.content,
                    is_published: body.is_published,
                },
            });

            return c.json({ message: "Post created successfully", data: newPost }, 201);
        } catch (error) {
            return c.json({ message: "Failed to create post" }, 500);
        }
    })
    .delete("/:id", async (c) => {
        try {
            const id = Number(c.req.param("id"));

            if (isNaN(id)) {
                return c.json({ message: "Invalid post ID" }, 400);
            }

            const existingPost = await prisma.post.findUnique({
                where: { id },
            });

            if (!existingPost) {
                return c.json({ message: "Post not found" }, 404);
            }

            const deletedPost = await prisma.post.delete({
                where: { id },
            });

            return c.json({ message: "Post deleted successfully", data: deletedPost }, 200);
        } catch (error) {
            return c.json({ message: "Failed to delete post" }, 500);
        }
    });