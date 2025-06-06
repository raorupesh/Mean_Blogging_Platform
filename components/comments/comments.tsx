"use client"

import { useState, useEffect } from "react"
import { Comment } from "@/components/comments/comment"
import { CommentForm } from "@/components/comments/comment-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/hooks/use-toast"
import { CommentWithUser } from "@/services/CommentService"

interface CommentsProps {
  postId: number
  currentUserId: number | null
}

export function Comments({ postId, currentUserId }: CommentsProps) {
  const [comments, setComments] = useState<CommentWithUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()
  
  const fetchComments = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch(`/api/posts/${postId}/comments`,{
        method: "GET",
        cache: "no-store",
      })
      
      if (!response.ok) {
        throw new Error("Failed to fetch comments")
      }
      
      const data = await response.json()
      setComments(data.comments || [])
    } catch (error) {
      setError("Failed to load comments")
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }
  
  useEffect(() => {
    fetchComments()
  }, [postId])
  
  const handleCommentAdded = (newComment: CommentWithUser) => {
    setComments((prevComments) => [newComment, ...prevComments])
  }
  
  const handleCommentUpdate = async (commentId: number, content: string) => {
    try {
      const response = await fetch(`/api/posts/${postId}/comments/${commentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content }),
      })
      
      if (!response.ok) {
        throw new Error("Failed to update comment")
      }
      
      const updatedComment = await response.json()
      
      setComments((prevComments) =>
        prevComments.map((comment) =>
          comment.id === commentId ? updatedComment : comment
        )
      )
      
      return true
    } catch (error) {
      console.error(error)
      throw error
    }
  }
  
  const handleCommentDelete = async (commentId: number) => {
    try {
      const response = await fetch(`/api/posts/${postId}/comments/${commentId}`, {
        method: "DELETE",
      })
      
      if (!response.ok) {
        throw new Error("Failed to delete comment")
      }
      
      setComments((prevComments) =>
        prevComments.filter((comment) => comment.id !== commentId)
      )
      
      return true
    } catch (error) {
      console.error(error)
      throw error
    }
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Comments {!isLoading && `(${comments.length})`}</CardTitle>
      </CardHeader>
      <CardContent>
        {currentUserId && (
          <CommentForm 
            postId={postId} 
            onCommentAdded={handleCommentAdded} 
          />
        )}
        
        {!currentUserId && (
          <p className="py-4 text-center text-muted-foreground">
            Please sign in to leave a comment.
          </p>
        )}
        
        <div className="mt-6">
          {isLoading ? (
            <CommentsLoading />
          ) : error ? (
            <div className="text-center py-6 text-red-500">{error}</div>
          ) : comments.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground">
              No comments yet. Be the first to comment!
            </div>
          ) : (
            <div>
              {comments.map((comment) => (
                <Comment
                  key={comment.id}
                  comment={{
                    ...comment,
                    createdAt: comment.createdAt ?? ""
                  }}
                  currentUserId={currentUserId}
                  onDelete={handleCommentDelete}
                  onUpdate={handleCommentUpdate}
                />
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function CommentsLoading() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="py-4 border-b border-gray-100 last:border-0">
          <div className="flex items-start gap-4">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
