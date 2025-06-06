import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookmarkButtonServer } from "@/components/bookmarks/bookmark-button-server"
import { AuthService } from "@/services/AuthService"
interface PostCardProps {
  post: {
    id: number
    title: string
    content: string
    created_at: Date
    tags: string[]
    user_id: number
    user_name: string | null
    imageUrl?: string
  }
}

export async function PostCard({ post }: PostCardProps) {

  if (!post.user_name) {
    const user = await AuthService.getUserById(post.user_id)
    post.user_name = user?.name || null
  }

  const createdAt = new Date(post.created_at)
  const timeAgo = formatDistanceToNow(createdAt, { addSuffix: true })

  // Truncate content for preview
  const contentPreview = post.content.length > 150 ? `${post.content.substring(0, 150)}...` : post.content

  return (
    <Link href={`/posts/${post.id}`} className="group">
      <Card className="h-full flex flex-col relative overflow-hidden backdrop-blur-xs shadow-lg transition-all duration-300 border border-slate-200/40 dark:border-slate-800/40 bg-white/50 dark:bg-slate-950/50 hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none">
        <div className="absolute inset-0 bg-linear-to-br from-white/20 to-transparent dark:from-white/10 pointer-events-none rounded-lg"></div>
        <div className="absolute -top-24 -right-24 w-40 h-40 bg-blue-200/30 dark:bg-blue-500/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute -bottom-24 -left-24 w-40 h-40 bg-purple-200/30 dark:bg-purple-500/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute inset-0 bg-linear-to-t from-transparent via-white/5 to-white/10 dark:via-slate-200/5 dark:to-slate-200/10 pointer-events-none"></div>

        {/* {post.imageUrl && (
        <div className="absolute bottom-2 right-2 w-24 h-24 opacity-30 overflow-hidden rounded-sm">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
      )} */}

        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="line-clamp-2">
              {post.title}
            </CardTitle>
            <BookmarkButtonServer postId={post.id} />
          </div>
          <div className="text-sm text-muted-foreground">
            {post.user_name || post.user_id}
            <span className="mx-1">·</span>
            <span>{timeAgo}</span>
          </div>
        </CardHeader>
        {/* <CardContent className="grow">
        <p className="text-muted-foreground line-clamp-3">{contentPreview}</p>
      </CardContent> */}
        {post.tags && post.tags.length > 0 && (
          <CardFooter className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <Badge key={index}>
                {tag}
              </Badge>
            ))}
          </CardFooter>
        )}
      </Card>
    </Link>
  )
}
