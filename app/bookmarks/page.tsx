import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { BookmarkService } from "@/services/BookmarkService"
import { PostCard } from "@/components/posts/post-card"

export const dynamic = "force-dynamic"

export default async function BookmarksPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/auth")
  }

  const bookmarks = await BookmarkService.getUserBookmarks(user.id)

  return (
    <div className="container max-w-5xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Your Bookmarks</h1>
      
      {bookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((bookmark) => (
            <PostCard
              key={bookmark.post.id}
              post={{
                id: bookmark.post.id,
                title: bookmark.post.title,
                content: bookmark.post.content,
                created_at: bookmark.post.createdAt || new Date(),
                tags: bookmark.post.tags || [],
                user_id: bookmark.post.userId,
                user_name: bookmark.post.user?.name || null,
                imageUrl: bookmark.post.imageUrl || undefined
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-4">No bookmarks yet</h2>
          <p className="text-muted-foreground mb-6">Start exploring and bookmark posts you want to save for later.</p>
        </div>
      )}
    </div>
  )
}
