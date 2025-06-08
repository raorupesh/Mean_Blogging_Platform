import { notFound } from "next/navigation"
import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { PostCard } from "@/components/posts/post-card"
import { AuthService } from "@/services/AuthService"
import { PostService } from "@/services/PostService"

export const dynamic = "force-dynamic"

export default async function UserProfilePage({ params }: { params: { id: string } }) {
  const { id } = await params
  const userId = Number.parseInt(id)

  if (isNaN(userId)) {
    notFound()
  }

  const users = await AuthService.getUserById(userId)

  if (!users) {
    notFound()
  }

  const currentUser = await getCurrentUser()
  const isCurrentUser = currentUser?.id === users.id

  const posts = await PostService.getPostsByUserId(userId)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold mb-4">{users.name}</h1>

        {users.bio && <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">{users.bio}</p>}

        <div className="flex justify-center gap-4">
          {isCurrentUser ? (
            <Link href="/posts/new">
              <Button>Write a Post</Button>
            </Link>
          ) : (
            <Link href={`/users/${users.id}/schedule`}>
              <Button>Schedule a Call</Button>
            </Link>
          )}
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Posts by {users.name}</h2>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={{
              id: post.id,
              title: post.title,
              content: post.content,
              created_at: post.createdAt || new Date(),
              tags: post.tags || [],
              user_id: post.userId,
              user_name: post.user?.name || users.name || "Unknown",
            }} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground">No posts yet</p>
        </div>
      )}
    </div>
  )
}
