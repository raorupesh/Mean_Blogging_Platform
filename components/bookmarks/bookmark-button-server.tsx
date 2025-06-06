import { getCurrentUser } from "@/lib/auth"
import { BookmarkService } from "@/services/BookmarkService"
import { BookmarkClient } from "./bookmark-client"

interface BookmarkButtonServerProps {
  postId: number
  size?: "sm" | "default" | "lg"
  variant?: "default" | "ghost" | "outline-solid"
  className?: string
}

export async function BookmarkButtonServer({ 
  postId, 
  size = "sm", 
  variant = "ghost", 
  className 
}: BookmarkButtonServerProps) {
  const currentUser = await getCurrentUser()
  
  if (!currentUser) {
    return null
  }
  
  // Check if post is already bookmarked
  const isBookmarked = await BookmarkService.isBookmarked(currentUser.id, postId)
  
  return (
    <BookmarkClient 
      postId={postId}
      isBookmarked={isBookmarked}
      size={size}
      variant={variant}
      className={className}
    />
  )
}
