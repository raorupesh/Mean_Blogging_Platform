import { redirect, notFound } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { PostForm } from "@/components/posts/post-form"
import { PostService } from "@/services/PostService"

export const dynamic = "force-dynamic"

export default async function EditPostPage({ params }: { params: { id: string } }) {
  const { id } = await params
  const postId = Number.parseInt(id)

  if (isNaN(postId)) {
    notFound()
  }

  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect("/auth")
  }

  const post = await PostService.getPostById(postId)

  if (!post) {
    notFound()
  }

  if (post.userId !== currentUser.id) {
    redirect(`/posts/${postId}`)
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Edit Post</h1>
      <PostForm post={{
        id: post.id,
        title: post.title,
        content: post.content,
        tags: post.tags || []
      }} />
    </div>
  )
}
