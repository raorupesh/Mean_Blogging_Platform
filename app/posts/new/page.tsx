import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { PostForm } from "@/components/posts/post-form"

export default async function NewPostPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/auth")
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Create a New Post</h1>
      <PostForm />
    </div>
  )
}
