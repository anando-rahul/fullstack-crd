import { useState } from "react";
import { Trash2 } from "lucide-react";
import type { Post } from "../types";
import { deletePost } from "../lib/delete-post";

interface PostCardProps {
	post: Post;
	onDeleted?: () => void;
	onDeleteError?: (message: string) => void;
}

export function PostCard({ post, onDeleted, onDeleteError }: PostCardProps) {
	const [isDeleting, setIsDeleting] = useState(false);

	const handleDelete = async () => {
		if (!confirm(`Yakin ingin menghapus post "${post.title}"?`)) return;

		setIsDeleting(true);
		try {
			await deletePost(post.id);
			onDeleted?.();
		} catch (error) {
			onDeleteError?.("Gagal menghapus post. Silakan coba lagi.");
		} finally {
			setIsDeleting(false);
		}
	};

	return (
		<div
			className={`border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow bg-white flex flex-col h-full ${isDeleting ? "opacity-50 pointer-events-none" : ""}`}
		>
			<h3 className="text-xl font-semibold mb-2 text-gray-800">
				{post.title}
			</h3>
			<p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
				{post.content}
			</p>
			<div className="flex justify-between items-center text-sm pt-4 border-t border-gray-100">
				<span
					className={`px-2 py-1 rounded-full text-xs font-medium ${post.is_published ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
				>
					{post.is_published ? "Published" : "Draft"}
				</span>
				<button
					type="button"
					onClick={handleDelete}
					disabled={isDeleting}
					className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
					title="Delete post"
				>
					<Trash2 size={18} />
				</button>
			</div>
		</div>
	);
}
