import type { Post } from "../types";

export async function deletePost(id: number): Promise<Post> {
	try {
		const res = await fetch(`http://localhost:8000/posts/${id}`, {
			method: "DELETE",
		});

		const result = await res.json();

		if (!res.ok) {
			console.error("Backend Error:", result);
			throw new Error(result.message || "Gagal menghapus postingan");
		}

		return result.data;
	} catch (error) {
		console.error("Fetch Error:", error);
		throw error;
	}
}
