"use client"

import { useState, useEffect } from "react"
import { Bookmark, BookmarkCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface BookmarkButtonProps {
  postId: number
  size?: "sm" | "default" | "lg"
  variant?: "default" | "ghost" | "outline-solid"
  className?: string
}

export function BookmarkButton({ postId, size = "sm", variant = "ghost", className }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  // Check if post is already bookmarked
  useEffect(() => {
    const checkBookmarkStatus = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(`/api/bookmarks/${postId}`)
        if (response.ok) {
          const data = await response.json()
          setIsBookmarked(data.isBookmarked)
        }
      } catch (error) {
        console.error("Error checking bookmark status:", error)
      } finally {
        setIsLoading(false)
      }
    }

    checkBookmarkStatus()
  }, [postId])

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
