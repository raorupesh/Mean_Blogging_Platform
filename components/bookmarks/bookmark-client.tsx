"use client"

import { useState } from "react"
import { Bookmark, BookmarkCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface BookmarkClientProps {
  postId: number
  isBookmarked: boolean
  size?: "sm" | "default" | "lg"
  variant?: "default" | "ghost" | "outline-solid"
  className?: string
}

export function BookmarkClient({
  postId,
  isBookmarked: initialIsBookmarked,
  size = "sm",
  variant = "ghost",
  className
}: BookmarkClientProps) {
  const [isBookmarked, setIsBookmarked] = useState(initialIsBookmarked)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const toggleBookmark = async () => {
    try {
      setIsLoading(true)
      
      if (isBookmarked) {
        // Remove bookmark
        const response = await fetch(`/api/bookmarks/${postId}`, {
          method: "DELETE"
        })
        
        if (response.ok) {
          setIsBookmarked(false)
          toast({
            title: "Bookmark removed",
            description: "Post removed from your bookmarks"
          })
        }
      } else {
        // Add bookmark
        const response = await fetch("/api/bookmarks", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ postId })
        })
        
        if (response.ok) {
          setIsBookmarked(true)
          toast({
            title: "Post bookmarked",
            description: "Post added to your bookmarks"
          })
        }
      }
    } catch (error) {
      console.error("Error toggling bookmark:", error)
      toast({
        title: "Error",
        description: "Failed to update bookmark",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      onClick={toggleBookmark}
      variant={variant}
      size={size}
      className={className}
      disabled={isLoading}
      aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
      title={isBookmarked ? "Remove bookmark" : "Add bookmark"}
    >
      {isBookmarked ? (
        <BookmarkCheck className="h-4 w-4" />
      ) : (
        <Bookmark className="h-4 w-4" />
      )}
    </Button>
  )
}
