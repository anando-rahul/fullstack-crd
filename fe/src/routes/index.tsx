import { useState } from "react";
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { getPosts } from '../modules/posts/lib/get-posts'
import { PostList } from '../modules/posts/components/post-list'
import { PostForm } from '../modules/posts/components/post-form'
import { Alert } from '../modules/posts/components/alert'

export const Route = createFileRoute('/')({
  component: Home,
  loader: getPosts,
})

function Home() {
  const posts = Route.useLoaderData();
  const router = useRouter();

  const [alert, setAlert] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showAlert = (message: string, type: "success" | "error") => {
    setAlert({ message, type });
  };

  const handleRefresh = () => {
    router.invalidate();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8 border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-gray-900">Post Management</h1>
      </div>

      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <PostForm onSuccess={() => {
            showAlert("Post berhasil dibuat!", "success");
            handleRefresh();
          }} onError={(msg) => {
            showAlert(msg, "error");
          }} />
        </div>

        <div className="lg:col-span-2">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-800">Post List</h2>
          </div>
          <PostList posts={posts} onPostDeleted={() => {
            showAlert("Post berhasil dihapus!", "success");
            handleRefresh();
          }} onPostDeleteError={(msg) => {
            showAlert(msg, "error");
          }} />
        </div>
      </div>
    </div>
  )
}
