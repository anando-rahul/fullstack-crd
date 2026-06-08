import type { Post } from "../types";
import { PostCard } from "./post-card";

interface PostListProps {
	posts: Post[];
	onPostDeleted?: () => void;
	onPostDeleteError?: (message: string) => void;
}

export function PostList({ posts, onPostDeleted, onPostDeleteError }: PostListProps) {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{posts.map((post) => (
				<PostCard key={post.id} post={post} onDeleted={onPostDeleted} onDeleteError={onPostDeleteError} />
			))}
		</div>
	);
}

