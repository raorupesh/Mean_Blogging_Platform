"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Markdown } from "@/components/markdown"
import { UploadButton } from "@/lib/file"
import Image from "next/image"

interface PostFormProps {
  post?: {
    id: number
    title: string
    content: string
    tags: string[]
    imageUrl?: string
  }
}

export function PostForm({ post }: PostFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [title, setTitle] = useState(post?.title || "")
  const [content, setContent] = useState(post?.content || "")
  const [tags, setTags] = useState(post?.tags?.join(", ") || "")
  const [imageUrl, setImageUrl] = useState(post?.imageUrl || "")

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const tagArray = tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0)

      const payload = {
        title,
        content,
        tags: tagArray,
        imageUrl
      }

      const endpoint = post ? `/api/posts/${post.id}` : "/api/posts"

      const method = post ? "PATCH" : "POST"

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong")
      }

      router.push(post ? `/posts/${post.id}` : "/")
      router.refresh()
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>{post ? "Edit Post" : "Create New Post"}</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && <div className="bg-red-50 text-red-500 p-3 rounded-md mb-4">{error}</div>}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="coverImage">Cover Image</Label>
            <div className="flex flex-col space-y-2">
              {imageUrl && (
                <div className="relative w-full h-48 mb-2 border rounded-md overflow-hidden bg-gray-100">
                  <Image
                    src={imageUrl}
                    alt="Cover image"
                    fill
                    className="object-contain"
                  />
                </div>
              )}
              <UploadButton
                endpoint="imageUploader"
                onClientUploadComplete={(res) => {
                  if (res && res[0]) {
                    setImageUrl(res[0].url);
                  }
                }}
                onUploadError={(error: Error) => {
                  setError(`Upload failed: ${error.message}`);
                }}
                appearance={{
                  button: "px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-md"
                }}
              />
              {imageUrl && (
                <Button 
                  type="button" 
                  variant="neutral" 
                  size="sm"
                  onClick={() => setImageUrl("")}
                  className="mt-2 w-fit mx-auto"
                >
                  Remove Image
                </Button>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Tabs defaultValue="write" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="write">Write</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
              <TabsContent value="write">
                <Textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-[200px]"
                  required
                />
              </TabsContent>
              <TabsContent value="preview">
                <div className="min-h-[200px] border rounded-md p-4 overflow-auto">
                  <Markdown content={content} />
                </div>
              </TabsContent>
            </Tabs>
          </div>
          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma separated)</Label>
            <Input
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="technology, programming, web"
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-between py-6">
          <Button type="button" variant="neutral" onClick={() => router.back()} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : post ? "Update Post" : "Create Post"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
