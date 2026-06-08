import type { Post } from "../types";

export async function getPosts(): Promise<Post[]> {
    try {
        const res = await fetch("http://localhost:8000/posts");
        const data = await res.json();
        return data.posts || [];
    } catch (error) {
        console.log(error)
    }

    return []
}

