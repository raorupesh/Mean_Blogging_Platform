import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { formatDistanceToNow } from "date-fns"
import { getCurrentUser } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookmarkButton } from "@/components/bookmarks/bookmark-button"
import { PostService } from "@/services/PostService"
import { Markdown } from "@/components/markdown"
import { Comments } from "@/components/comments/comments"

export default async function PostPage({ params }: { params: { id: string } }) {
  const { id } = await params
  const postId = Number.parseInt(id)

  if (isNaN(postId)) {
    notFound()
  }

  const post = await PostService.getPostById(postId)

  if (!post) {
    notFound()
  }

  const user = post.user
  const currentUser = await getCurrentUser()
  const isAuthor = currentUser?.id === post.userId
  const createdAt = post.createdAt ? new Date(post.createdAt) : new Date()
  const timeAgo = formatDistanceToNow(createdAt, { addSuffix: true })
  return (
    <div className="max-w-3xl mx-auto">
      <article className="mx-auto">
        <h1 className="text-4xl font-bold mb-6">{post.title}</h1>

        <div className="flex items-center gap-4 my-6">
          <Link href={`/users/${user?.id}`} className="font-medium hover:underline">
            {user?.name}
          </Link>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{timeAgo}</span>

          {currentUser && (
            <>
              <span className="text-muted-foreground">·</span>
              <BookmarkButton postId={post.id} />
            </>
          )}

          {isAuthor && (
            <>
              <span className="text-muted-foreground">·</span>
              <Link href={`/posts/${post.id}/edit`}>
                <Button variant="neutral" size="sm">
                  Edit
                </Button>
              </Link>

              <Link href={`/posts/${post.id}/delete`}>
                <Button variant="neutral" size="sm" className="text-red-500">
                  Delete
                </Button>
              </Link>
            </>
          )}
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag: string, index: number) => (
              <Badge key={index} variant="neutral">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        
        {post.imageUrl && (
          <div className="relative w-full h-80 my-8 rounded-lg overflow-hidden">
            <Image 
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}        <div className="my-8">
          <Markdown content={post.content} className="medium-style" />
        </div>
      </article>
      
      <div className="my-12">
        <Comments postId={postId} currentUserId={currentUser?.id || null} />
      </div>
    </div>
  )
}
