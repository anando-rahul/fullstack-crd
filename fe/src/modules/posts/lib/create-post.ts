import type { Post } from "../types";

export async function createPost(data: Omit<Post, "id" | "slug">) {
    try {
        const res = await fetch("http://localhost:8000/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });
        
        const result = await res.json();
        
        if (!res.ok) {
            console.error("Backend Error:", result);
            throw new Error(result.message || "Gagal membuat postingan");
        }
        
        return result;
    } catch (error) {
        console.error("Fetch Error:", error);
        throw error;
    }
}